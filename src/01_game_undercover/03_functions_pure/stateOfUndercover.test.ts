import { expect, test } from 'bun:test';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import type { IdOfRoleOfUndercover } from '@/01_game_undercover/01_types/textsOfUndercover.ts';
import {
  eliminatePlayer,
  goOn,
  indexesOfWinners,
  keepEveryone,
  makeStateOfUndercover,
  winWithRightGuess,
} from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';

const ROLES: IdOfRoleOfUndercover[] = ['player', 'wrongWord', 'player', 'withoutWord', 'player'];

function firstVote(): StateOfUndercover {
  return makeStateOfUndercover(ROLES, [2, 3, 4, 0, 1]);
}

test('Undercover: a tie keeps everyone for one more lap', () => {
  const next = keepEveryone(firstVote());
  expect(next.phase).toBe('vote');
  expect(next.lap).toBe(2);
  expect(next.playersLeft.length).toBe(5);
});

test('Undercover: when everyone has the same word, a tie ends the game and the players win', () => {
  const end = keepEveryone(makeStateOfUndercover(['player', 'player', 'player', 'player'], [0, 1, 2, 3]));
  expect(end.phase).toBe('finished');
  expect(indexesOfWinners(end)).toEqual([0, 1, 2, 3]);
});

test('Undercover: the player out never plays again', () => {
  const next = goOn(eliminatePlayer(firstVote(), 2));
  expect(next.phase).toBe('vote');
  expect(next.playersLeft).toEqual([3, 4, 0, 1]);
});

test('Undercover: the players win once everyone else is out', () => {
  const secondVote = goOn(eliminatePlayer(firstVote(), 1));
  const lastChance = eliminatePlayer(secondVote, 3);
  expect(lastChance.phase).toBe('guess');
  const end = goOn(lastChance);
  expect(end.phase).toBe('finished');
  expect(indexesOfWinners(end)).toEqual([0, 2, 4]);
});

test('Undercover: the player without a word wins alone with the right guess', () => {
  const end = winWithRightGuess(eliminatePlayer(firstVote(), 3));
  expect(end.phase).toBe('finished');
  expect(indexesOfWinners(end)).toEqual([3]);
});

test('Undercover: the others win once a single player with the word is left', () => {
  const secondVote = goOn(eliminatePlayer(firstVote(), 2));
  const end = goOn(eliminatePlayer(secondVote, 4));
  expect(end.phase).toBe('finished');
  expect(indexesOfWinners(end)).toEqual([1, 3]);
});
