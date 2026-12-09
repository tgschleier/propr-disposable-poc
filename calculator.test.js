'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { add, subtract } = require('./calculator');

test('addition', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-2, 3), 1);
  assert.equal(add(0, 0), 0);
});

test('subtraction', () => {
  assert.equal(subtract(5, 3), 2);
  assert.equal(subtract(3, 5), -2);
  assert.equal(subtract(0, 0), 0);
});
