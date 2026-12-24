import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { EVERY_PLAYER_IS_INSIDER } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { countOfInsiders } from '@/01_game_insider/03_functions_pure/countOfInsiders.ts';

test('Insider: nobody, one player, or everyone but the game master', () => {
  expect(countOfInsiders(0, 6, () => 0.5)).toBe(0);
  expect(countOfInsiders(1, 6, () => 0.5)).toBe(1);
  expect(countOfInsiders(EVERY_PLAYER_IS_INSIDER, 6, () => 0.5)).toBe(5);
});

test('Insider: a count at random is one of the three, never a number in between', () => {
  expect(countOfInsiders(COUNT_AT_RANDOM, 6, () => 0)).toBe(0);
  expect(countOfInsiders(COUNT_AT_RANDOM, 6, () => 0.5)).toBe(1);
  expect(countOfInsiders(COUNT_AT_RANDOM, 6, () => 0.99)).toBe(5);
});
