import { expect, test } from 'bun:test';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import type { FlagToGuess } from '@/01_game_flags/01_types/stateOfFlags.ts';
import {
  claimFlag,
  goToNextFlag,
  indexesOfPlayersByRank,
  indexesOfWinners,
  lettersOfName,
  makeStateOfFlags,
  pointsOfFind,
  secondsBeforeNextHint,
  showLetter,
  skipFlag,
  slotsOfName,
  tickFlag,
  wordsOfSlots,
} from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';

const FLAGS: FlagToGuess[] = [
  { code: 'italy', name: 'Italie' },
  { code: 'peru', name: 'Pérou' },
];

const FIRST_RANDOM = () => 0;

const SECONDS_BETWEEN_HINTS = 10;

function stateAfterHints(countOfHints: number, extraSeconds = 0) {
  const seconds = countOfHints * SECONDS_BETWEEN_HINTS + extraSeconds;
  let state = makeStateOfFlags(3, FLAGS, SECONDS_BETWEEN_HINTS, 1, false);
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
  expect(stateAfterHints(1, -1).lettersShown).toEqual([]);
});

test('one new letter shows after each wait', () => {
  expect(stateAfterHints(1).lettersShown).toEqual(['I']);
  expect(stateAfterHints(2).lettersShown).toEqual(['I', 'T']);
});

test('the wait for the next letter counts down and starts again', () => {
  expect(secondsBeforeNextHint(stateAfterHints(0))).toBe(SECONDS_BETWEEN_HINTS);
  expect(secondsBeforeNextHint(stateAfterHints(1, 3))).toBe(SECONDS_BETWEEN_HINTS - 3);
  expect(secondsBeforeNextHint(stateAfterHints(1))).toBe(SECONDS_BETWEEN_HINTS);
});

test('the answer shows by itself when the last letter appears', () => {
  const state = stateAfterHints(5);
  expect(state.lettersShown.length).toBe(5);
  expect(state.phase).toBe('revealed');
  expect(state.indexOfSolver).toBeNull();
  expect(state.points).toEqual([0, 0, 0]);
});

test('the clock stops once the answer is shown', () => {
  const revealed = stateAfterHints(5);
  expect(tickFlag(revealed, FIRST_RANDOM)).toBe(revealed);
});

test('a find is worth less and less as letters appear', () => {
  expect(pointsOfFind(stateAfterHints(0))).toBe(3);
  expect(pointsOfFind(stateAfterHints(2))).toBe(2);
  expect(pointsOfFind(stateAfterHints(4))).toBe(1);
});

test('claiming gives the points of the moment and shows the answer', () => {
  const state = claimFlag(stateAfterHints(2), 1);
  expect(state.points).toEqual([0, 2, 0]);
  expect(state.indexOfSolver).toBe(1);
  expect(state.pointsWon).toBe(2);
  expect(state.phase).toBe('revealed');
});

test('a second claim corrects a wrong tap: the points move to the other player', () => {
  const wrong = claimFlag(makeStateOfFlags(3, FLAGS, SECONDS_BETWEEN_HINTS, 1, false), 0);
  const corrected = claimFlag(wrong, 2);
  expect(corrected.points).toEqual([0, 0, 3]);
  expect(corrected.indexOfSolver).toBe(2);
  expect(claimFlag(corrected, 2).points).toEqual([0, 0, 3]);
});

test('nobody can claim once the answer was asked', () => {
  const skipped = skipFlag(makeStateOfFlags(3, FLAGS, SECONDS_BETWEEN_HINTS, 1, false));
  expect(claimFlag(skipped, 1)).toBe(skipped);
});

test('skipping shows the answer without a point', () => {
  const state = skipFlag(makeStateOfFlags(3, FLAGS, SECONDS_BETWEEN_HINTS, 1, false));
  expect(state.phase).toBe('revealed');
  expect(state.points).toEqual([0, 0, 0]);
});

test('the next flag starts clean, then the game ends', () => {
  const next = goToNextFlag(claimFlag(stateAfterHints(1, 2), 0));
  expect(next.indexOfFlag).toBe(1);
  expect(next.lettersShown).toEqual([]);
  expect(next.secondsSinceLetter).toBe(0);
  expect(next.indexOfSolver).toBeNull();
  expect(next.phase).toBe('guessing');
  expect(goToNextFlag(skipFlag(next)).phase).toBe('finished');
});

test('players are ranked by points', () => {
  const state = { ...makeStateOfFlags(3, FLAGS, SECONDS_BETWEEN_HINTS, 1, false), points: [1, 3, 2] };
  expect(indexesOfPlayersByRank(state)).toEqual([1, 2, 0]);
});

test('a tie at the top has several winners', () => {
  const state = { ...makeStateOfFlags(3, FLAGS, SECONDS_BETWEEN_HINTS, 1, false), points: [2, 3, 3] };
  expect(indexesOfWinners(state)).toEqual([1, 2]);
});

test('the time between letters follows the option', () => {
  let state = makeStateOfFlags(3, FLAGS, 5, 1, false);
  for (let second = 0; second < 5; second++) {
    state = tickFlag(state, () => 0);
  }
  expect(state.lettersShown.length).toBe(1);
  expect(secondsBeforeNextHint(state)).toBe(5);
});

test('only the last flag multiplies its points', () => {
  const first = makeStateOfFlags(3, FLAGS, SECONDS_BETWEEN_HINTS, 2, false);
  expect(pointsOfFind(first)).toBe(3);
  const last = goToNextFlag(skipFlag(first));
  expect(pointsOfFind(last)).toBe(6);
  expect(claimFlag(last, 1).points).toEqual([0, 6, 0]);
});

test('without a timer, letters only appear on demand', () => {
  const start = makeStateOfFlags(3, FLAGS, WITHOUT_TIME, 1, false);
  expect(tickFlag(start, FIRST_RANDOM)).toBe(start);
  expect(showLetter(start, FIRST_RANDOM).lettersShown).toEqual(['I']);
});

test('a letter on demand starts the wait again', () => {
  const state = showLetter(stateAfterHints(0, 7), FIRST_RANDOM);
  expect(state.lettersShown.length).toBe(1);
  expect(secondsBeforeNextHint(state)).toBe(SECONDS_BETWEEN_HINTS);
});

test('the last letter on demand shows the answer', () => {
  let state = makeStateOfFlags(3, FLAGS, WITHOUT_TIME, 1, false);
  for (let count = 0; count < 5; count++) state = showLetter(state, FIRST_RANDOM);
  expect(state.phase).toBe('revealed');
  expect(showLetter(state, FIRST_RANDOM)).toBe(state);
});

test('the words of a name stay apart', () => {
  const words = wordsOfSlots(slotsOfName('Arabie du Sud', [], false));
  const lengths: number[] = [];
  for (const word of words) lengths.push(word.length);
  expect(lengths).toEqual([6, 2, 3]);
});
