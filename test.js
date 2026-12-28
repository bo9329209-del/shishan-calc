const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = __dirname;
const page = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const ctx = { module: {} };
vm.runInNewContext(page.split("<script>")[1].split("</script>")[0], ctx);
const calc = ctx.module.exports;
let checks = 0;
const check = (actual, expected) => { assert.equal(actual, expected); checks += 1; };

for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) for (let c = 0; c < 2; c++) {
  const [digit, carry] = ctx.查表(a, b, c);
  check(digit + 10 * carry, a + b + c);
}
for (let a = -11; a <= 11; a++) for (let b = -11; b <= 11; b++) {
  for (const [op, value] of [["+", a + b], ["-", a - b], ["*", a * b]]) check(calc(a, op, b).结果, String(value));
}
for (const [a, op, b, value] of [
  ["0.1", "+", "0.2", "0.3"], ["-0.5", "*", "0.03", "-0.015"],
  [1, "/", 3, "≈ 0.333333333333"], [-2, "/", 3, "≈ -0.666666666667"],
  [-2, "/", -3, "≈ 0.666666666667"], [3, "/", 2, "1.5"],
  ["999999999999999999", "+", 1, "1000000000000000000"],
  [".5", "+", ".25", "0.75"], ["-.5", "+", ".25", "-0.25"],
  ["+0.5", "*", "-0.2", "-0.1"], ["0", "*", "-999", "0"],
  ["1.005", "+", "0.005", "1.01"], ["1.20", "-", "1.2", "0"],
  ["0.000000000001", "+", "0.000000000002", "0.000000000003"],
  ["5", "/", "8", "0.625"], ["1", "/", "8", "0.125"]
]) check(calc(a, op, b).结果, value);

assert.throws(() => calc(1, "/", 0)); checks += 1;
assert.throws(() => calc("x", "+", 2)); checks += 1;
assert.throws(() => calc("1e3", "+", 2)); checks += 1;
assert.throws(() => calc(1, "%", 2)); checks += 1;
check(calc(1, "+", 1).章.length, 20);

new vm.Script(app, { filename: "app.js" }); checks += 1;
assert(page.includes(app)); checks += 1;
assert(page.includes('<meta name="viewport"')); checks += 1;
for (const id of ["calculator-form", "left-operand", "operator", "right-operand", "result", "copy-result", "history-list", "clear-history", "status"]) {
  assert(page.includes(`id="${id}"`)); checks += 1;
}
assert(!page.includes('href="#"')); checks += 1;
assert(!/<script[^>]+src=/i.test(page)); checks += 1;
console.log(`${checks} checks passed：算术正确，审批手续齐全。`);
