import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_SIGNS } from '@/01_game_signs/02_constants/optionsOfSigns.ts';
import { WITHOUT_DECOYS } from '@/01_game_signs/02_constants/rulesOfSigns.ts';
import { TEXTS_OF_SIGNS } from '@/01_game_signs/02_constants/textsOfSigns.ts';
import { roundOfSigns } from '@/01_game_signs/03_functions_pure/roundOfSigns.ts';
import { duosOfCards } from '@/01_game_signs/03_functions_pure/stateOfSigns.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_SIGNS, undefined);

function gesturesOf(countOfPlayers: number, options = OPTIONS): Set<string | null> {
  const gestures = new Set<string | null>();
  for (const card of roundOfSigns(countOfPlayers, 'french', options, [], () => 0.5).cards) {
    gestures.add(card.secretWord);
  }
  return gestures;
}

test('two duos share a gesture, every other player has their own', () => {
  const round = roundOfSigns(7, 'french', OPTIONS, [], () => 0.5);
  expect(round.cards.length).toBe(7);
  expect(duosOfCards(round.cards, TEXTS_OF_SIGNS.french).length).toBe(2);
  expect(gesturesOf(7).size).toBe(5);
});

test('there are never more duos than the table can seat', () => {
  const round = roundOfSigns(5, 'english', { ...OPTIONS, countOfDuos: 3 }, [], () => 0.5);
  expect(duosOfCards(round.cards, TEXTS_OF_SIGNS.english).length).toBe(2);
});

test('without decoys, the others have no gesture and are never a duo', () => {
  const options = { ...OPTIONS, countOfDuos: 1, gesturesOfOthers: WITHOUT_DECOYS };
  const round = roundOfSigns(6, 'english', options, [], () => 0.5);
  expect(duosOfCards(round.cards, TEXTS_OF_SIGNS.english).length).toBe(1);
  expect(round.namesSeenAfter.length).toBe(1);
});

test('a count at random stays between one duo and the maximum of the table', () => {
  for (const number of [0, 0.4, 0.99]) {
    const round = roundOfSigns(4, 'french', { ...OPTIONS, countOfDuos: COUNT_AT_RANDOM }, [], () => number);
    const { length } = duosOfCards(round.cards, TEXTS_OF_SIGNS.french);
    expect(length).toBeGreaterThanOrEqual(1);
    expect(length).toBeLessThanOrEqual(2);
  }
});
