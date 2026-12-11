import { expect, test } from 'bun:test';
import type { FlagToGuess } from '@/01_game_flags/01_types/stateOfFlags.ts';
import {
  goToNextFlag,
  guessLetter,
  indexesOfPlayersByRank,
  lettersOfName,
  makeStateOfFlags,
  skipFlag,
  slotsOfName,
} from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';

const FLAGS: FlagToGuess[] = [
  { code: 'italy', name: 'Italie' },
  { code: 'peru', name: 'Pérou' },
];

test('letters of a name ignore accents, spaces and signs', () => {
  expect(lettersOfName('Côte d’Ivoire')).toEqual(['C', 'O', 'T', 'E', 'D', 'I', 'V', 'R']);
});

test('slots hide the letters not yet tried and show signs', () => {
  const slots = slotsOfName('Pérou-X', ['E', 'O'], false);
  const hidden: boolean[] = [];
  for (const slot of slots) hidden.push(slot.isHidden);
  expect(hidden).toEqual([true, false, true, false, true, false, true]);
  for (const slot of slotsOfName('Pérou', [], true)) expect(slot.isHidden).toBe(false);
});

test('a right letter keeps the turn', () => {
  const state = guessLetter(makeStateOfFlags(3, FLAGS), 'I');
  expect(state.indexOfPlayer).toBe(0);
  expect(state.lives).toEqual([3, 3, 3]);
});

test('a wrong letter costs a life and passes the turn', () => {
  const state = guessLetter(makeStateOfFlags(3, FLAGS), 'Z');
  expect(state.lives).toEqual([2, 3, 3]);
  expect(state.indexOfPlayer).toBe(1);
});

test('the same letter twice changes nothing', () => {
  const once = guessLetter(makeStateOfFlags(3, FLAGS), 'Z');
  expect(guessLetter(once, 'Z')).toBe(once);
});

test('the last letter scores a point and shows the answer', () => {
  let state = makeStateOfFlags(3, FLAGS);
  for (const letter of ['I', 'T', 'A', 'L', 'E']) state = guessLetter(state, letter);
  expect(state.phase).toBe('revealed');
  expect(state.points).toEqual([1, 0, 0]);
  expect(state.indexOfSolver).toBe(0);
});

test('a player with no life left is skipped', () => {
  let state = makeStateOfFlags(3, FLAGS);
  state = { ...state, lives: [3, 1, 3], indexOfPlayer: 1 };
  state = guessLetter(state, 'Z');
  expect(state.lives).toEqual([3, 0, 3]);
  expect(state.indexOfPlayer).toBe(2);
  state = guessLetter(state, 'Q');
  expect(state.indexOfPlayer).toBe(0);
});

test('the game ends when one player is left', () => {
  let state = makeStateOfFlags(2, FLAGS);
  state = { ...state, lives: [3, 1], indexOfPlayer: 1 };
  expect(guessLetter(state, 'Z').phase).toBe('finished');
});

test('skipping reveals the answer without a point', () => {
  const state = skipFlag(makeStateOfFlags(3, FLAGS));
  expect(state.phase).toBe('revealed');
  expect(state.points).toEqual([0, 0, 0]);
});

test('the next flag starts clean with the next player, then the game ends', () => {
  const revealed = skipFlag(makeStateOfFlags(3, FLAGS));
  const next = goToNextFlag(revealed);
  expect(next.indexOfFlag).toBe(1);
  expect(next.lettersTried).toEqual([]);
  expect(next.indexOfPlayer).toBe(1);
  expect(goToNextFlag(skipFlag(next)).phase).toBe('finished');
});

test('players are ranked by points, then by lives', () => {
  const state = { ...makeStateOfFlags(3, FLAGS), points: [1, 2, 2], lives: [3, 1, 2] };
  expect(indexesOfPlayersByRank(state)).toEqual([2, 1, 0]);
});
