(() => {
  "use strict";

  const 找 = (selector) => document.querySelector(selector);
  const form = 找("#calculator-form");
  const 左 = 找("#left-operand");
  const 符 = 找("#operator");
  const 右 = 找("#right-operand");
  const 结果 = 找("#result");
  const 印章 = 找("#stamp");
  const 耗时 = 找("#elapsed");
  const 轨迹 = 找("#trail");
  const 复制 = 找("#copy-result");
  const 状态 = 找("#status");
  const 历史清单 = 找("#history-list");
  const 历史数量 = 找("#history-count");
  const 空档案 = 找("#history-empty");
  const 清空 = 找("#clear-history");
  const 档案室钥匙 = "shishan-calc:history:v1";
  const 最多留档 = 8;
  const 显示符号 = { "+": "+", "-": "−", "*": "×", "/": "÷" };
  let 最近批复 = null;
  let 历史 = 调档();

  function 调档() {
    try {
      const 档案 = JSON.parse(localStorage.getItem(档案室钥匙) || "[]");
      if (!Array.isArray(档案)) return [];
      return 档案.filter((单) =>
        单 && typeof 单.左 === "string" && typeof 单.右 === "string" &&
        Object.hasOwn(显示符号, 单.符) && typeof 单.结果 === "string"
      ).slice(0, 最多留档);
    } catch {
      return [];
    }
  }

  function 归档() {
    try {
      localStorage.setItem(档案室钥匙, JSON.stringify(历史));
      return true;
    } catch {
      return false;
    }
  }

  function 算式(单) {
    return `${单.左} ${显示符号[单.符]} ${单.右}`;
  }

  function 画历史() {
    历史清单.replaceChildren();
    历史数量.textContent = String(历史.length);
    空档案.hidden = 历史.length > 0;
    清空.disabled = 历史.length === 0;

    历史.forEach((单) => {
      const 项 = document.createElement("li");
      const 按钮 = document.createElement("button");
      按钮.type = "button";
      按钮.className = "history-entry";
      按钮.setAttribute("aria-label", `重新调取 ${算式(单)}，结果 ${单.结果}`);

      const 旧算式 = document.createElement("span");
      旧算式.className = "history-expression";
      旧算式.textContent = 算式(单);
      const 旧结果 = document.createElement("strong");
      旧结果.textContent = 单.结果;
      按钮.append(旧算式, 旧结果);
      按钮.addEventListener("click", () => {
        左.value = 单.左;
        符.value = 单.符;
        右.value = 单.右;
        form.requestSubmit();
        结果.focus();
      });
      项.append(按钮);
      历史清单.append(项);
    });
  }

  function 画轨迹(章) {
    轨迹.replaceChildren();
    章.forEach((部门, 序号) => {
      const 项 = document.createElement("li");
      项.textContent = `${String(序号 + 1).padStart(2, "0")} · ${部门}`;
      轨迹.append(项);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const 开始 = performance.now();
    try {
      const 单 = 上班(左.value.trim(), 符.value, 右.value.trim());
      最近批复 = 单;
      结果.textContent = 单.结果;
      印章.textContent = `已盖 ${单.章.length} 章`;
      印章.dataset.state = "approved";
      耗时.textContent = `本次审批耗时 ${Math.max(1, Math.round(performance.now() - 开始))} 毫秒`;
      复制.disabled = false;
      状态.textContent = "批复已下达，可复制归档。";
      画轨迹(单.章);

      const 新档案 = { 左: 单.左, 右: 单.右, 符: 单.符, 结果: 单.结果 };
      if (!历史[0] || 算式(历史[0]) !== 算式(新档案) || 历史[0].结果 !== 单.结果) {
        历史 = [新档案, ...历史].slice(0, 最多留档);
        if (!归档()) 状态.textContent = "批复已下达；浏览器拒绝存档，但计算结果不受影响。";
      }
      画历史();
    } catch (error) {
      最近批复 = null;
      结果.textContent = error instanceof Error ? error.message : "材料异常，已退件";
      印章.textContent = "退件";
      印章.dataset.state = "rejected";
      耗时.textContent = "本次未形成有效批复";
      复制.disabled = true;
      状态.textContent = "请检查两处数字和运算符后重新提交。";
      画轨迹([]);
    }
  });

  async function 复制文本(文字) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(文字);
        return;
      } catch { /* 权限被拒绝时继续使用本地复制方案。 */ }
    }
    const 临时稿 = document.createElement("textarea");
    临时稿.value = 文字;
    临时稿.setAttribute("readonly", "");
    临时稿.className = "clipboard-helper";
    document.body.append(临时稿);
    临时稿.select();
    const 成功 = document.execCommand("copy");
    临时稿.remove();
    if (!成功) throw new Error("复制失败");
  }

  复制.addEventListener("click", async () => {
    if (!最近批复) return;
    复制.disabled = true;
    try {
      await 复制文本(`${算式(最近批复)} = ${最近批复.结果}\n—— 屎山计算器，已盖 ${最近批复.章.length} 章`);
      状态.textContent = "批复已复制到剪贴板。";
      复制.textContent = "已复制";
    } catch {
      状态.textContent = "浏览器不允许自动复制，请选中结果后手动复制。";
      复制.textContent = "复制失败";
    } finally {
      复制.disabled = false;
      window.setTimeout(() => { 复制.textContent = "复制批复"; }, 1600);
    }
  });

  清空.addEventListener("click", () => {
    历史 = [];
    try { localStorage.removeItem(档案室钥匙); } catch { /* 无法访问本地档案室也不影响计算。 */ }
    画历史();
    状态.textContent = "历史档案已销毁，仅清空此浏览器中的记录。";
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  画历史();
  form.requestSubmit();
})();
