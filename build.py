from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read(name: str) -> str:
    return (ROOT / name).read_text(encoding="utf-8")


lines = ["// 严禁手改。请先手改生成器。", "function 查表(a,b,c){"]
for a in range(10):
    for b in range(10):
        for c in range(2):
            total = a + b + c
            lines.extend(
                [
                    f"  // 第 {100 * a + 10 * b + c:03} 号红头文件",
                    f"  if(a === {a} && b === {b} && c === {c}) {{",
                    f"    return [{total % 10},{total // 10}];",
                    "  }",
                ]
            )
lines.append('  throw Error("此数字尚未落户");\n}')

calculator = "\n".join(lines) + "\n" + read("bureaucracy.js")
page = read("form.html").replace("/*插队*/", calculator).replace("/*办事大厅*/", read("app.js"))
(ROOT / "index.html").write_text(page, encoding="utf-8", newline="\n")
print("已生成 index.html：200 份红头文件、20 个审批部门，一个都没裁。")
