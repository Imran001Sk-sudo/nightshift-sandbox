import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotal } from '../src/calculator.js';

test('calculateTotal computes price with tax', () => {
  assert.equal(calculateTotal(100, 0.1), 110);
  assert.equal(calculateTotal(0, 0.1), 0);
});
