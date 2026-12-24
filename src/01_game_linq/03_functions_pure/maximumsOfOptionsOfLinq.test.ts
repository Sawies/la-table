import { expect, test } from 'bun:test';
import { maximumsOfOptionsOfLinq } from '@/01_game_linq/03_functions_pure/maximumsOfOptionsOfLinq.ts';

test('Linq: at least one player has no word', () => {
  expect(maximumsOfOptionsOfLinq(4)).toEqual({ countOfSpies: 3 });
  expect(maximumsOfOptionsOfLinq(5)).toEqual({ countOfSpies: 4 });
  expect(maximumsOfOptionsOfLinq(12)).toEqual({ countOfSpies: 4 });
});
