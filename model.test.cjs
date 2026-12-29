const test = require("node:test");
const assert = require("node:assert/strict");
const { compare, baseline, sample } = require("./model.js");
test("the starting icon differs in three cells", () => {
  const run = compare(baseline, sample(), 2);
  assert.deepEqual(run.changed, [6, 25, 54]);
  assert.equal(run.ratio, 3 / 64);
  assert.equal(run.pass, false);
});
test("the budget includes equality and identical images need no allowance", () => {
  assert.equal(compare(baseline, sample(), 3).pass, true);
  assert.equal(compare(baseline, [...baseline], 0).pass, true);
  assert.equal(
    compare(
      baseline,
      baseline.map((p) => 1 - p),
      64,
    ).changed.length,
    64,
  );
});
test("invalid images or budgets cannot pass", () => {
  assert.throws(() => compare([], baseline, 0));
  assert.throws(() => compare(baseline, Array(64).fill(2), 0));
  assert.throws(() => compare(baseline, sample(), -1));
});
