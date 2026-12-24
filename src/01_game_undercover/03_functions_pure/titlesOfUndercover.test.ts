import { expect, test } from 'bun:test';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';
import { makeStateOfUndercover } from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';
import { titleOfEnd, titleOfPlayerOut } from '@/01_game_undercover/03_functions_pure/titlesOfUndercover.ts';

const texts = TEXTS_OF_UNDERCOVER.english;
const state = makeStateOfUndercover(['player', 'wrongWord', 'player'], [0, 1, 2]);

test('the end names the side that won', () => {
  expect(titleOfEnd({ ...state, winners: 'players' }, texts)).toBe(texts.titleWhenPlayersWin);
  expect(titleOfEnd({ ...state, winners: 'intruders' }, texts)).toBe(texts.titleWhenIntrudersWin);
  expect(titleOfEnd({ ...state, winners: 'guesser' }, texts)).toBe(texts.titleWhenGuessIsRight);
});

test('the player who leaves is named with their role', () => {
  const title = titleOfPlayerOut({ ...state, indexOfPlayerOut: 1 }, ['Ana', 'Bob', 'Cleo'], texts);
  expect(title).toContain('Bob');
  expect(title).toContain(texts.roles.wrongWord.name);
});
