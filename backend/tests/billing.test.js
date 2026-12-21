const assert = require('assert');
const { calculateBill } = require('../src/controllers/usageController');

const service = { firstHourRate: 30, additionalHourRate: 10 };

const case1 = calculateBill(new Date('2026-12-21T10:00:00Z'), new Date('2026-12-21T11:00:00Z'), service);
assert.strictEqual(case1.billedHours, 1);
assert.strictEqual(case1.totalAmount, 30);

const case2 = calculateBill(new Date('2026-12-21T10:00:00Z'), new Date('2026-12-21T11:01:00Z'), service);
assert.strictEqual(case2.billedHours, 2);
assert.strictEqual(case2.totalAmount, 40);

const case3 = calculateBill(new Date('2026-12-21T10:00:00Z'), new Date('2026-12-21T11:20:00Z'), service);
assert.strictEqual(case3.durationMinutes, 80);
assert.strictEqual(case3.billedHours, 2);
assert.strictEqual(case3.totalAmount, 40);

const case4 = calculateBill(new Date('2026-12-21T10:00:00Z'), new Date('2026-12-21T12:05:00Z'), service);
assert.strictEqual(case4.billedHours, 3);
assert.strictEqual(case4.totalAmount, 50);

console.log('All billing tests passed!');
