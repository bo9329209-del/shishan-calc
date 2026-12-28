# 屎山计算器 · Shishan Calc

一些屎山代码

> 为了算清 0.1 + 0.2，我们成立了 20 个部门。

[下载屎山计算器 v1.0.0（ZIP）](https://github.com/bo9329209-del/shishan-calc/releases/download/v1.0.0/shishan-calc-1.0.0.zip)，解压后找到 **index.html**，用现代浏览器打开。无需安装、联网或注册。点「查阅审批轨迹」检查哪个部门又在摸鱼。

## 技术债务交接

- 加法靠 200 条红头文件，逐位登记。异号直接走特批。
- 减法由右操作数事业部负责改口供。
- 乘法逐位重复加钱，除法私自引入 BigInt。十进制加减乘精确，除法四舍五入到 12 位小数，有舍入时显示 ≈。
- 每个部门都把整份公文序列化再反序列化一次。请勿优化，否则会导致大面积失业。

## 本地开发

用 Python 3.9+ 运行 `python build.py`，从 form.html 和 bureaucracy.js 生成独立网页。用 Node.js 18+ 运行 `node test.js` 检查生成文件。没有第三方依赖。

这是 AI 辅助制作的娱乐项目。欢迎提交更烂的实现，前提是答案必须对。MIT License.
