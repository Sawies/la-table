import { expect, test } from 'bun:test';
import { maximumOfInsiders } from '@/01_game_insider/03_functions_pure/maximumOfInsiders.ts';

test('Insider: the game master and one player are always left', () => {
  expect(maximumOfInsiders(4)).toBe(2);
  expect(maximumOfInsiders(5)).toBe(3);
  expect(maximumOfInsiders(12)).toBe(3);
});
