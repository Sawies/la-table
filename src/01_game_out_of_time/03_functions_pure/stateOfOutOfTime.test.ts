import { expect, test } from 'bun:test';
import type { StateOfOutOfTime } from '@/01_game_out_of_time/01_types/stateOfOutOfTime.ts';
import {
  canPassWord,
  correctWord,
  findWord,
  keepTeams,
  makeStateOfOutOfTime,
  passWord,
  pointsOfTurn,
  shuffleTeams,
  startRoundOfWords,
  startTurn,
  tickTurn,
  validateTurn,
} from '@/01_game_out_of_time/03_functions_pure/stateOfOutOfTime.ts';

const MIDDLE = () => 0.5;
const WORDS = ['cat', 'dog', 'cow'];
const SECONDS = 3;

function firstTurn(): StateOfOutOfTime {
  return startTurn(startRoundOfWords(keepTeams(makeStateOfOutOfTime([0, 1, 2, 3], WORDS, SECONDS, 3))));
}

function afterAllTheTime(state: StateOfOutOfTime): StateOfOutOfTime {
  let current = state;
  for (let second = 0; second < SECONDS; second += 1) {
    current = tickTurn(current);
  }
  return current;
}

test('a word found leaves the pile, a word passed goes under it', () => {
  const state = passWord(findWord(firstTurn()));
  expect(state.pile).toEqual(['cow', 'dog']);
  expect(state.wordsOfTurn).toEqual([
    { word: 'cat', isFound: true },
    { word: 'dog', isFound: false },
  ]);
});

test('a word passed then found counts once', () => {
  const state = findWord(findWord(passWord(findWord(firstTurn()))));
  expect(state.phase).toBe('checking');
  expect(state.wordsOfTurn.length).toBe(3);
  expect(pointsOfTurn(state)).toBe(3);
});

test('the last word cannot be passed', () => {
  const state = findWord(findWord(firstTurn()));
  expect(canPassWord(state)).toBe(false);
  expect(passWord(state)).toBe(state);
});

test('when the time is over, the word on screen is not found and stays in the pile', () => {
  const state = afterAllTheTime(findWord(firstTurn()));
  expect(state.phase).toBe('checking');
  expect(state.wordsOfTurn.at(-1)).toEqual({ word: 'dog', isFound: false });
  expect(state.pile).toEqual(['dog', 'cow']);
  expect(findWord(state)).toBe(state);
});

test('a correction moves the word and the point', () => {
  const state = afterAllTheTime(findWord(firstTurn()));
  const found = correctWord(state, 1);
  expect(found.pile).toEqual(['cow']);
  expect(pointsOfTurn(found)).toBe(2);
  const lost = correctWord(state, 0);
  expect(lost.pile).toEqual(['dog', 'cow', 'cat']);
  expect(pointsOfTurn(lost)).toBe(0);
});

test('a correction can bring back a round that looked finished', () => {
  const finished = findWord(findWord(findWord(firstTurn())));
  expect(validateTurn(finished, MIDDLE).phase).toBe('announcing');
  const next = validateTurn(correctWord(finished, 0), MIDDLE);
  expect(next.phase).toBe('passing');
  expect(next.pile).toEqual(['cat']);
  expect(next.points).toEqual([2, 0]);
});

test('the same words come back each round, then the game ends', () => {
  let state = firstTurn();
  for (let round = 0; round < 3; round += 1) {
    expect(state.indexOfRound).toBe(round);
    expect([...state.pile].sort()).toEqual([...WORDS].sort());
    state = validateTurn(findWord(findWord(findWord(state))), MIDDLE);
    if (round < 2) state = startTurn(startRoundOfWords(state));
  }
  expect(state.phase).toBe('finished');
  expect(state.points).toEqual([6, 3]);
});

test('shuffling the teams keeps everyone, once', () => {
  const state = shuffleTeams(makeStateOfOutOfTime([0, 1, 2, 3, 4], WORDS, SECONDS, 3), MIDDLE);
  expect(state.teams.flat().sort()).toEqual([0, 1, 2, 3, 4]);
  expect(state.teams[0].length).toBe(3);
});
