import { expect, test } from 'bun:test';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { rolesInPlayOfInsider } from '@/01_game_insider/03_functions_pure/rolesInPlayOfInsider.ts';

function namesAndCounts(options: ValuesOfOptions, countOfPlayers: number): string[] {
  const lines: string[] = [];
  for (const { texts, count } of rolesInPlayOfInsider(
    'english',
    valuesOfOptionsCompleted(OPTIONS_OF_INSIDER, options),
    countOfPlayers
  )) {
    lines.push(texts.name + ': ' + (count ?? 'others'));
  }
  return lines;
}

test('Insider: only the roles that can be dealt are explained, with their number', () => {
  expect(namesAndCounts({ countOfInsiders: 0 }, 6)).toEqual(['Game master: 1', 'Player: others']);
  expect(namesAndCounts({ countOfInsiders: COUNT_AT_RANDOM }, 6)).toEqual([
    'Game master: 1',
    'Impostor: 🎲 0 to 3',
    'Player: others',
  ]);
  expect(namesAndCounts({ countOfInsiders: 3 }, 4)).toEqual(['Game master: 1', 'Impostor: 2', 'Player: others']);
});
