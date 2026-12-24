import { expect, test } from 'bun:test';
import type { StateOfUndercover } from '@/01_game_undercover/01_types/stateOfUndercover.ts';
import type { IdOfRoleOfUndercover } from '@/01_game_undercover/01_types/textsOfUndercover.ts';
import {
  eliminatePlayer,
  goOn,
  goToNextClue,
  indexesOfWinners,
  keepEveryone,
  makeStateOfUndercover,
  winWithRightGuess,
} from '@/01_game_undercover/03_functions_pure/stateOfUndercover.ts';

const ROLES: IdOfRoleOfUndercover[] = ['player', 'wrongWord', 'player', 'withoutWord', 'player'];

function stateAtVote(state: StateOfUndercover): StateOfUndercover {
  let stateNow = state;
  while (stateNow.phase === 'clue') {
    stateNow = goToNextClue(stateNow);
  }
  return stateNow;
}

function firstVote(): StateOfUndercover {
  return stateAtVote(makeStateOfUndercover(ROLES, [2, 3, 4, 0, 1]));
}

test('Undercover: everyone gives a clue, then the table votes', () => {
  const start = makeStateOfUndercover(ROLES, [2, 3, 4, 0, 1]);
  expect(goToNextClue(start).indexOfTurn).toBe(1);
  expect(goToNextClue(start).phase).toBe('clue');
  expect(firstVote().phase).toBe('vote');
});

test('Undercover: a tie keeps everyone for one more lap', () => {
  const next = keepEveryone(firstVote());
  expect(next.phase).toBe('clue');
  expect(next.lap).toBe(2);
  expect(next.playersLeft.length).toBe(5);
});

test('Undercover: when everyone has the same word, a tie ends the game and the players win', () => {
  const end = keepEveryone(stateAtVote(makeStateOfUndercover(['player', 'player', 'player', 'player'], [0, 1, 2, 3])));
  expect(end.phase).toBe('finished');
  expect(indexesOfWinners(end)).toEqual([0, 1, 2, 3]);
});

test('Undercover: the player out never plays again', () => {
  const next = goOn(eliminatePlayer(firstVote(), 2));
  expect(next.phase).toBe('clue');
  expect(next.playersLeft).toEqual([3, 4, 0, 1]);
});

test('Undercover: the players win once everyone else is out', () => {
  const secondVote = stateAtVote(goOn(eliminatePlayer(firstVote(), 1)));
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
  const secondVote = stateAtVote(goOn(eliminatePlayer(firstVote(), 2)));
  const end = goOn(eliminatePlayer(secondVote, 4));
  expect(end.phase).toBe('finished');
  expect(indexesOfWinners(end)).toEqual([1, 3]);
});
