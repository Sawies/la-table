import { expect, test } from 'bun:test';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { EVERY_PLAYER_IS_INSIDER } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { rolesInPlayOfInsider } from '@/01_game_insider/03_functions_pure/rolesInPlayOfInsider.ts';

function namesAndCounts(options: ValuesOfOptions): string[] {
  const lines: string[] = [];
  for (const { texts, count } of rolesInPlayOfInsider(
    'english',
    valuesOfOptionsCompleted(OPTIONS_OF_INSIDER, options)
  )) {
    lines.push(texts.name + ': ' + (count ?? 'others'));
  }
  return lines;
}

test('Insider: only the roles that can be dealt are explained, with their number', () => {
  expect(namesAndCounts({ countOfInsiders: 0 })).toEqual(['Game master: 1', 'Player: others']);
  expect(namesAndCounts({ countOfInsiders: COUNT_AT_RANDOM })).toEqual([
    'Game master: 1',
    'Impostor: 🎲 0, 1 or all',
    'Player: others',
  ]);
  expect(namesAndCounts({ countOfInsiders: 1 })).toEqual(['Game master: 1', 'Impostor: 1', 'Player: others']);
});

test('Insider: when everyone is an impostor, the table reads the same roles as with a count at random', () => {
  expect(namesAndCounts({ countOfInsiders: EVERY_PLAYER_IS_INSIDER })).toEqual(
    namesAndCounts({ countOfInsiders: COUNT_AT_RANDOM })
  );
});
