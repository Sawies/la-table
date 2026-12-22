import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';

test('a chosen count is kept, up to the maximum', () => {
  expect(countOfRole(2, 1, 3, () => 0)).toBe(2);
  expect(countOfRole(3, 1, 2, () => 0)).toBe(2);
});

test('a count at random goes from the minimum to the maximum', () => {
  expect(countOfRole(COUNT_AT_RANDOM, 1, 3, () => 0)).toBe(1);
  expect(countOfRole(COUNT_AT_RANDOM, 1, 3, () => 0.5)).toBe(2);
  expect(countOfRole(COUNT_AT_RANDOM, 1, 3, () => 0.99)).toBe(3);
});
