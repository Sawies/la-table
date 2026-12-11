import { expect, test } from 'bun:test';
import { WORDS_OF_LINQ } from '@/01_game_linq/02_constants/wordsOfLinq.ts';
import { roundOfLinq } from '@/01_game_linq/03_functions_pure/roundOfLinq.ts';

test('Linq: two spies share the same word, the others get a neutral card', () => {
  const round = roundOfLinq(6, 'english', [], () => 0.5);
  const secretWords: string[] = [];
  for (const card of round.cards) {
    if (card.secretWord !== null) secretWords.push(card.secretWord);
  }
  expect(secretWords.length).toBe(2);
  expect(secretWords[0]).toBe(secretWords[1]);
  expect(WORDS_OF_LINQ.english).toContain(secretWords[0]);
});

test('Linq: no timer', () => {
  expect(roundOfLinq(4, 'french', [], () => 0).phases).toEqual([]);
});

test('a word that was seen comes back only after the others', () => {
  const first = roundOfLinq(4, 'english', [], () => 0);
  const second = roundOfLinq(4, 'english', first.namesSeenAfter, () => 0);
  expect(second.namesSeenAfter.length).toBe(2);
  expect(second.namesSeenAfter[0]).toBe(first.namesSeenAfter[0]);
  expect(second.namesSeenAfter[1]).not.toBe(first.namesSeenAfter[0]);
});
