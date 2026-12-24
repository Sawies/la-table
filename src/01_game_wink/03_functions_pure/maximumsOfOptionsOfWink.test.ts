import { expect, test } from 'bun:test';
import { maximumsOfOptionsOfWink } from '@/01_game_wink/03_functions_pure/maximumsOfOptionsOfWink.ts';

test('a second sandman needs seven players, a third needs ten', () => {
  expect(maximumsOfOptionsOfWink(4).countOfSandmen).toBe(1);
  expect(maximumsOfOptionsOfWink(6).countOfSandmen).toBe(1);
  expect(maximumsOfOptionsOfWink(7).countOfSandmen).toBe(2);
  expect(maximumsOfOptionsOfWink(9).countOfSandmen).toBe(2);
  expect(maximumsOfOptionsOfWink(10).countOfSandmen).toBe(3);
  expect(maximumsOfOptionsOfWink(20).countOfSandmen).toBe(3);
});
