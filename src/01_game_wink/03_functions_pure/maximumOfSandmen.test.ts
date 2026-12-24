import { expect, test } from 'bun:test';
import { maximumOfSandmen } from '@/01_game_wink/03_functions_pure/maximumOfSandmen.ts';

test('a second sandman needs seven players, a third needs ten', () => {
  expect(maximumOfSandmen(4)).toBe(1);
  expect(maximumOfSandmen(6)).toBe(1);
  expect(maximumOfSandmen(7)).toBe(2);
  expect(maximumOfSandmen(9)).toBe(2);
  expect(maximumOfSandmen(10)).toBe(3);
  expect(maximumOfSandmen(20)).toBe(3);
});
