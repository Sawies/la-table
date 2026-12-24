import { expect, test } from 'bun:test';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_LINQ } from '@/01_game_linq/02_constants/optionsOfLinq.ts';
import { rolesInPlayOfLinq } from '@/01_game_linq/03_functions_pure/rolesInPlayOfLinq.ts';

function namesAndCounts(options: ValuesOfOptions, countOfPlayers: number): string[] {
  const lines: string[] = [];
  for (const { texts, count } of rolesInPlayOfLinq(
    'english',
    valuesOfOptionsCompleted(OPTIONS_OF_LINQ, options),
    countOfPlayers
  )) {
    lines.push(texts.name + ': ' + (count ?? 'others'));
  }
  return lines;
}

test('Linq: only the roles that can be dealt are explained, with their number', () => {
  expect(namesAndCounts({ countOfSpies: COUNT_AT_RANDOM }, 6)).toEqual(['Partner: 🎲 At random', 'No word: others']);
  expect(namesAndCounts({ countOfSpies: 4 }, 4)).toEqual(['Partner: 3', 'No word: others']);
});
