import { expect, test } from 'bun:test';
import { roundOfLinq } from '@/01-game-linq/03-functions-pure/roundOfLinq.ts';

test('Linq : deux espions partagent le même mot, les autres ont une carte neutre', () => {
  const round = roundOfLinq(6, () => 0.5);
  const secretWords: string[] = [];
  for (const card of round.cards) {
    if (card.secretWord !== null) secretWords.push(card.secretWord);
  }
  expect(secretWords.length).toBe(2);
  expect(secretWords[0]).toBe(secretWords[1]);
});

test('Linq : pas de chrono', () => {
  expect(roundOfLinq(4, () => 0).phases).toEqual([]);
});
