const test = require('node:test');
const assert = require('node:assert');
const { calculateBill } = require('../src/bill');

test('adds 5% GST to the subtotal', () => {
  assert.deepStrictEqual(calculateBill(100, 2), {
    subtotal: 200,
    gst: 10,
    total: 210
  });
});

test('rejects a negative price', () => {
  assert.throws(() => calculateBill(-5, 1), /Price/);
});

test('rejects a fractional quantity', () => {
  assert.throws(() => calculateBill(50, 1.5), /Quantity/);
});