import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import {
  countsOfUndercover,
  optionsThatFitTheTable,
} from '@/01_game_undercover/03_functions_pure/countsOfUndercover.ts';

test('Undercover: the chosen counts are dealt when the table is big enough', () => {
  const options = { countOfWrongWords: 2, countOfPlayersWithoutWord: 3 };
  expect(countsOfUndercover(options, 7, () => 0)).toEqual(options);
});

test('Undercover: a small table lowers the count of players without a word first', () => {
  expect(optionsThatFitTheTable({ countOfWrongWords: 1, countOfPlayersWithoutWord: 3 }, 4)).toEqual({
    countOfWrongWords: 1,
    countOfPlayersWithoutWord: 1,
  });
});

test('Undercover: a count at random goes from none to three', () => {
  const options = { countOfWrongWords: 1, countOfPlayersWithoutWord: COUNT_AT_RANDOM };
  expect(countsOfUndercover(options, 10, () => 0).countOfPlayersWithoutWord).toBe(0);
  expect(countsOfUndercover(options, 10, () => 0.99).countOfPlayersWithoutWord).toBe(3);
});

test('Undercover: whatever is chosen, two players share the word and what is announced is dealt', () => {
  for (const countOfWrongWords of [1, 2, COUNT_AT_RANDOM]) {
    for (const countOfPlayersWithoutWord of [0, 1, 2, 3, COUNT_AT_RANDOM]) {
      for (const countOfPlayers of [4, 5, 6, 7, 10]) {
        for (const number of [0, 0.5, 0.99]) {
          const options = { countOfWrongWords, countOfPlayersWithoutWord };
          const announced = optionsThatFitTheTable(options, countOfPlayers);
          const dealt = countsOfUndercover(options, countOfPlayers, () => number);
          const countWithTheWord = countOfPlayers - dealt.countOfWrongWords - dealt.countOfPlayersWithoutWord;
          expect(countWithTheWord).toBeGreaterThanOrEqual(2);
          expect(dealt.countOfWrongWords).toBeGreaterThanOrEqual(1);
          if (countOfWrongWords !== COUNT_AT_RANDOM) {
            expect(dealt.countOfWrongWords).toBe(announced.countOfWrongWords);
          }
          if (countOfPlayersWithoutWord !== COUNT_AT_RANDOM) {
            expect(dealt.countOfPlayersWithoutWord).toBe(announced.countOfPlayersWithoutWord);
          }
        }
      }
    }
  }
});
