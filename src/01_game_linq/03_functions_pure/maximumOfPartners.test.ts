import { expect, test } from 'bun:test';
import { maximumOfPartners } from '@/01_game_linq/03_functions_pure/maximumOfPartners.ts';

test('Linq: at least one player has no word', () => {
  expect(maximumOfPartners(4)).toBe(3);
  expect(maximumOfPartners(5)).toBe(4);
  expect(maximumOfPartners(12)).toBe(4);
});
