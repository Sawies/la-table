import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_SIGNS } from '@/01_game_signs/02_constants/optionsOfSigns.ts';
import { rolesInPlayOfSigns } from '@/01_game_signs/03_functions_pure/rolesInPlayOfSigns.ts';

function linesOf(countOfDuos: number, countOfPlayers: number): string[] {
  const options = { ...valuesOfOptionsCompleted(OPTIONS_OF_SIGNS, undefined), countOfDuos };
  const lines: string[] = [];
  for (const { texts, count } of rolesInPlayOfSigns('english', options, countOfPlayers)) {
    lines.push(texts.name + ': ' + (count ?? 'others'));
  }
  return lines;
}

test('the other players are explained only when there are some', () => {
  expect(linesOf(2, 6)).toEqual(['Partner: 2 pairs', 'Player: others']);
  expect(linesOf(3, 4)).toEqual(['Partner: 2 pairs']);
  expect(linesOf(COUNT_AT_RANDOM, 4)).toEqual(['Partner: 🎲 1 to 3 pairs', 'Player: others']);
});
