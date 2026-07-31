import { Given, Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';

let first = 0;
let second = 0;
let result = 0;

Given('the first number is {int}', function (value: number) {
  first = value;
});

Given('the second number is {int}', function (value: number) {
  second = value;
});

When('I add both numbers', function () {
  result = first + second;
});

Then('the result should be {int}', function (expected: number) {
  assert.equal(result, expected);
});
