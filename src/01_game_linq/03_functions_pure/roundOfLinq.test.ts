import { expect, test } from 'bun:test';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { OPTIONS_OF_LINQ } from '@/01_game_linq/02_constants/optionsOfLinq.ts';
import { WORDS_OF_LINQ } from '@/01_game_linq/02_constants/wordsOfLinq.ts';
import { roundOfLinq } from '@/01_game_linq/03_functions_pure/roundOfLinq.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_LINQ, undefined);

test('Linq: two partners share the same word, the others get a neutral card', () => {
  const round = roundOfLinq(6, 'english', OPTIONS, [], () => 0.5);
  const secretWords: string[] = [];
  for (const card of round.cards) {
    if (card.secretWord !== null) secretWords.push(card.secretWord);
  }
  expect(secretWords.length).toBe(2);
  expect(secretWords[0]).toBe(secretWords[1]);
  expect(WORDS_OF_LINQ.english).toContain(secretWords[0]);
});

test('Linq: one clue each by default, without a timer', () => {
  const round = roundOfLinq(4, 'french', OPTIONS, [], () => 0);
  expect(round.turns.length).toBe(4);
  expect(round.phases).toEqual([]);
});

test('a word that was seen comes back only after the others', () => {
  const first = roundOfLinq(4, 'english', OPTIONS, [], () => 0);
  const second = roundOfLinq(4, 'english', OPTIONS, first.namesSeenAfter, () => 0);
  expect(second.namesSeenAfter.length).toBe(2);
  expect(second.namesSeenAfter[0]).toBe(first.namesSeenAfter[0]);
  expect(second.namesSeenAfter[1]).not.toBe(first.namesSeenAfter[0]);
});

test('Linq: the number of partners follows the option', () => {
  const round = roundOfLinq(6, 'english', { ...OPTIONS, countOfSpies: 3 }, [], () => 0);
  let countOfPartners = 0;
  for (const card of round.cards) {
    if (card.secretWord !== null) countOfPartners += 1;
  }
  expect(countOfPartners).toBe(3);
});

test('Linq: at least one player is not a partner', () => {
  const round = roundOfLinq(3, 'english', { ...OPTIONS, countOfSpies: 3 }, [], () => 0);
  let countOfPartners = 0;
  for (const card of round.cards) {
    if (card.secretWord !== null) countOfPartners += 1;
  }
  expect(countOfPartners).toBe(2);
});

test('Linq: a count at random always gives at least two partners and one player without word', () => {
  const options = { ...OPTIONS, countOfSpies: COUNT_AT_RANDOM };
  for (const number of [0, 0.3, 0.6, 0.99]) {
    const round = roundOfLinq(4, 'french', options, [], () => number);
    const words: string[] = [];
    for (const card of round.cards) {
      if (card.secretWord !== null) words.push(card.secretWord);
    }
    expect(words.length).toBeGreaterThanOrEqual(2);
    expect(words.length).toBeLessThanOrEqual(3);
    expect(round.rolesInPlay[0].count).toBe('🎲 2 à 3');
  }
});
