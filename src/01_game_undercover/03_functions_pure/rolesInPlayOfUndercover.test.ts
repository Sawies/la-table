import { expect, test } from 'bun:test';
import { rolesInPlayOfUndercover } from '@/01_game_undercover/03_functions_pure/rolesInPlayOfUndercover.ts';

function namesAndCounts(countOfWrongWords: number, hasPlayerWithoutWord: number): string[] {
  const lines: string[] = [];
  for (const { texts, count } of rolesInPlayOfUndercover('english', { countOfWrongWords, hasPlayerWithoutWord })) {
    lines.push(texts.name + ': ' + (count ?? 'others'));
  }
  return lines;
}

test('Undercover: only the roles that can be dealt are explained, with their number', () => {
  expect(namesAndCounts(1, 0)).toEqual(['Wrong word: 1', 'Player: others']);
  expect(namesAndCounts(2, 1)).toEqual(['Wrong word: 2', 'No word: 1', 'Player: others']);
});
