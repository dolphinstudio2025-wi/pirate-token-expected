const assert = require('node:assert');
const { expectedChestsFor, probabilityAtLeastOne } = require('./index');

console.log('Testing pirate-token-expected...');

assert.strictEqual(expectedChestsFor(0.01), 100);
assert.strictEqual(expectedChestsFor(1), 1);

const p = probabilityAtLeastOne(0.01, 50);
assert.ok(p > 0.39 && p < 0.40, `Expected ~0.395, got ${p}`);
assert.strictEqual(probabilityAtLeastOne(0, 10), 0);
assert.strictEqual(probabilityAtLeastOne(1, 1), 1);

for (const rate of [0, -0.1, 2, NaN, '0.5']) {
  assert.throws(() => expectedChestsFor(rate), /Drop rate/);
}
for (const rate of [-0.1, 5, NaN, '0.5']) {
  assert.throws(() => probabilityAtLeastOne(rate, 2), /Drop rate/);
}
assert.throws(() => probabilityAtLeastOne(0.5, -1), /Chest count/);

console.log('All tests passed!');
