import { expect, test } from 'bun:test';
import { COUNTS_OF_HIDDEN_ROLE } from '@/00_shared/02_constants/hiddenRoles.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import {
  countsOfHiddenRoles,
  hiddenRolesThatFitTheTable,
  maximumsOfHiddenRoles,
} from '@/00_shared/03_functions_pure/countsOfHiddenRoles.ts';

test('the chosen counts are dealt when the table is big enough', () => {
  const options = { countOfWrongWords: 2, countOfPlayersWithoutWord: 3 };
  expect(countsOfHiddenRoles(options, 7, () => 0)).toEqual(options);
});

test('a small table lowers the count of players without a word first', () => {
  expect(hiddenRolesThatFitTheTable({ countOfWrongWords: 1, countOfPlayersWithoutWord: 3 }, 4)).toEqual({
    countOfWrongWords: 1,
    countOfPlayersWithoutWord: 1,
  });
});

test('a count at random goes from none to three', () => {
  const options = { countOfWrongWords: COUNT_AT_RANDOM, countOfPlayersWithoutWord: COUNT_AT_RANDOM };
  expect(countsOfHiddenRoles(options, 10, () => 0)).toEqual({ countOfWrongWords: 0, countOfPlayersWithoutWord: 0 });
  expect(countsOfHiddenRoles(options, 10, () => 0.99)).toEqual({ countOfWrongWords: 3, countOfPlayersWithoutWord: 3 });
});

test('whatever is chosen, two players share the word and what is announced is dealt', () => {
  for (const countOfWrongWords of COUNTS_OF_HIDDEN_ROLE) {
    for (const countOfPlayersWithoutWord of COUNTS_OF_HIDDEN_ROLE) {
      for (const countOfPlayers of [4, 5, 6, 7, 10]) {
        for (const number of [0, 0.5, 0.99]) {
          const options = { countOfWrongWords, countOfPlayersWithoutWord };
          const announced = hiddenRolesThatFitTheTable(options, countOfPlayers);
          const dealt = countsOfHiddenRoles(options, countOfPlayers, () => number);
          const countWithTheWord = countOfPlayers - dealt.countOfWrongWords - dealt.countOfPlayersWithoutWord;
          expect(countWithTheWord).toBeGreaterThanOrEqual(2);
          expect(dealt.countOfWrongWords).toBeGreaterThanOrEqual(0);
          expect(dealt.countOfPlayersWithoutWord).toBeGreaterThanOrEqual(0);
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

test('players without a word only get the places the impostors leave', () => {
  expect(maximumsOfHiddenRoles(5, { countOfWrongWords: 2, countOfPlayersWithoutWord: 0 })).toEqual({
    countOfWrongWords: 3,
    countOfPlayersWithoutWord: 1,
  });
});

test('a draw of impostors is not offered when no place is left', () => {
  const options = { countOfWrongWords: COUNT_AT_RANDOM, countOfPlayersWithoutWord: 2 };
  expect(maximumsOfHiddenRoles(4, options).countOfWrongWords).toBe(0);
  expect(hiddenRolesThatFitTheTable(options, 4)).toEqual({ countOfWrongWords: 0, countOfPlayersWithoutWord: 2 });
});
