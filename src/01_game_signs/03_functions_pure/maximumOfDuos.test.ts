import { expect, test } from 'bun:test';
import { maximumOfDuos } from '@/01_game_signs/03_functions_pure/maximumOfDuos.ts';

test('two players per duo, three duos at most', () => {
  expect(maximumOfDuos(4)).toBe(2);
  expect(maximumOfDuos(5)).toBe(2);
  expect(maximumOfDuos(12)).toBe(3);
});
