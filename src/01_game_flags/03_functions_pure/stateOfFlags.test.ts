import { expect, test } from 'bun:test';
import type { FlagToGuess } from '@/01_game_flags/01_types/stateOfFlags.ts';
import {
  claimFlag,
  goToNextFlag,
  indexesOfPlayersByRank,
  indexesOfWinners,
  lettersOfName,
  makeStateOfFlags,
  pointsOfFind,
  skipFlag,
  slotsOfName,
  tickFlag,
} from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';

const FLAGS: FlagToGuess[] = [
  { code: 'italy', name: 'Italie' },
  { code: 'peru', name: 'Pérou' },
];

const FIRST_RANDOM = () => 0;

function stateAfterSeconds(seconds: number) {
  let state = makeStateOfFlags(3, FLAGS);
  for (let second = 0; second < seconds; second++) state = tickFlag(state, FIRST_RANDOM);
  return state;
}

test('letters of a name ignore accents, spaces and signs', () => {
  expect(lettersOfName('Côte d’Ivoire')).toEqual(['C', 'O', 'T', 'E', 'D', 'I', 'V', 'R']);
});

test('slots hide the letters not yet shown and show signs', () => {
  const slots = slotsOfName('Pérou-X', ['E', 'O'], false);
  const hidden: boolean[] = [];
  for (const slot of slots) hidden.push(slot.isHidden);
  expect(hidden).toEqual([true, false, true, false, true, false, true]);
  for (const slot of slotsOfName('Pérou', [], true)) expect(slot.isHidden).toBe(false);
});

test('no letter shows before the first hint', () => {
  expect(stateAfterSeconds(4).lettersShown).toEqual([]);
});

test('one new letter shows every few seconds', () => {
  expect(stateAfterSeconds(5).lettersShown).toEqual(['I']);
  expect(stateAfterSeconds(10).lettersShown).toEqual(['I', 'T']);
});

test('the answer shows by itself when the last letter appears', () => {
  const state = stateAfterSeconds(25);
  expect(state.lettersShown.length).toBe(5);
  expect(state.phase).toBe('revealed');
  expect(state.indexOfSolver).toBeNull();
  expect(state.points).toEqual([0, 0, 0]);
});

test('the clock stops once the answer is shown', () => {
  const revealed = stateAfterSeconds(25);
  expect(tickFlag(revealed, FIRST_RANDOM)).toBe(revealed);
});

test('a find is worth less and less as letters appear', () => {
  expect(pointsOfFind(stateAfterSeconds(0))).toBe(3);
  expect(pointsOfFind(stateAfterSeconds(10))).toBe(2);
  expect(pointsOfFind(stateAfterSeconds(20))).toBe(1);
});

test('claiming gives the points of the moment and shows the answer', () => {
  const state = claimFlag(stateAfterSeconds(10), 1);
  expect(state.points).toEqual([0, 2, 0]);
  expect(state.indexOfSolver).toBe(1);
  expect(state.pointsWon).toBe(2);
  expect(state.phase).toBe('revealed');
});

test('a second claim on the same flag changes nothing', () => {
  const once = claimFlag(makeStateOfFlags(3, FLAGS), 0);
  expect(claimFlag(once, 2)).toBe(once);
});

test('skipping shows the answer without a point', () => {
  const state = skipFlag(makeStateOfFlags(3, FLAGS));
  expect(state.phase).toBe('revealed');
  expect(state.points).toEqual([0, 0, 0]);
});

test('the next flag starts clean, then the game ends', () => {
  const next = goToNextFlag(claimFlag(stateAfterSeconds(7), 0));
  expect(next.indexOfFlag).toBe(1);
  expect(next.lettersShown).toEqual([]);
  expect(next.secondsOfFlag).toBe(0);
  expect(next.indexOfSolver).toBeNull();
  expect(next.phase).toBe('guessing');
  expect(goToNextFlag(skipFlag(next)).phase).toBe('finished');
});

test('players are ranked by points', () => {
  const state = { ...makeStateOfFlags(3, FLAGS), points: [1, 3, 2] };
  expect(indexesOfPlayersByRank(state)).toEqual([1, 2, 0]);
});

test('a tie at the top has several winners', () => {
  const state = { ...makeStateOfFlags(3, FLAGS), points: [2, 3, 3] };
  expect(indexesOfWinners(state)).toEqual([1, 2]);
});
