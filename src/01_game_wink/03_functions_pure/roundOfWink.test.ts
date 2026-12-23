import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_WINK } from '@/01_game_wink/02_constants/optionsOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';
import { roundOfWink } from '@/01_game_wink/03_functions_pure/roundOfWink.ts';
import { rolesOfCards } from '@/01_game_wink/03_functions_pure/stateOfWink.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_WINK, undefined);

function countOfSandmenIn(countOfPlayers: number, countOfSandmen: number, random: () => number): number {
  const round = roundOfWink(countOfPlayers, 'french', { ...OPTIONS, countOfSandmen }, [], random);
  expect(round.cards.length).toBe(countOfPlayers);
  let count = 0;
  for (const role of rolesOfCards(round.cards, TEXTS_OF_WINK.french)) {
    if (role === 'sandman') count += 1;
  }
  return count;
}

test('one sandman, or two from seven players', () => {
  expect(countOfSandmenIn(4, 1, () => 0.5)).toBe(1);
  expect(countOfSandmenIn(6, 2, () => 0.5)).toBe(1);
  expect(countOfSandmenIn(7, 2, () => 0.5)).toBe(2);
});

test('a count at random always gives a sandman', () => {
  expect(countOfSandmenIn(8, COUNT_AT_RANDOM, () => 0)).toBe(1);
  expect(countOfSandmenIn(8, COUNT_AT_RANDOM, () => 0.99)).toBe(2);
});
