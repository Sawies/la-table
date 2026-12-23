import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { rolesInPlayOfUndercover } from '@/01_game_undercover/03_functions_pure/rolesInPlayOfUndercover.ts';

function namesAndCounts(options: ValuesOfOptions, countOfPlayers: number): string[] {
  const lines: string[] = [];
  for (const { texts, count } of rolesInPlayOfUndercover('english', options, countOfPlayers)) {
    lines.push(texts.name + ': ' + (count ?? 'others'));
  }
  return lines;
}

test('Undercover: only the roles that can be dealt are explained, with their number', () => {
  const withoutAny = { countOfWrongWords: 1, countOfPlayersWithoutWord: 0 };
  const withThree = { countOfWrongWords: 2, countOfPlayersWithoutWord: 3 };
  const atRandom = { countOfWrongWords: 1, countOfPlayersWithoutWord: COUNT_AT_RANDOM };
  expect(namesAndCounts(withoutAny, 6)).toEqual(['Wrong word: 1', 'Player: others']);
  expect(namesAndCounts(withThree, 8)).toEqual(['Wrong word: 2', 'No word: 3', 'Player: others']);
  expect(namesAndCounts(withThree, 5)).toEqual(['Wrong word: 2', 'No word: 1', 'Player: others']);
  expect(namesAndCounts(atRandom, 6)).toEqual(['Wrong word: 1', 'No word: 🎲 0 to 3', 'Player: others']);
});
