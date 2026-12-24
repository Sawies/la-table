import { expect, test } from 'bun:test';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import {
  orderFromPlayerWithWord,
  orderFromRandomPlayer,
  turnsOfPlayers,
} from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';

test('the order starts from a random player and goes around the table', () => {
  expect(orderFromRandomPlayer(4, () => 0)).toEqual([0, 1, 2, 3]);
  expect(orderFromRandomPlayer(4, () => 0.5)).toEqual([2, 3, 0, 1]);
  expect(orderFromRandomPlayer(4, () => 0.99)).toEqual([3, 0, 1, 2]);
});

test('a player without a word never starts', () => {
  const withWord: RoleCard = { theme: null, role: '', trueRole: '', secretWord: 'Sea', mission: '' };
  const withoutWord: RoleCard = { ...withWord, secretWord: null };
  expect(orderFromPlayerWithWord([0, 1, 2], [withoutWord, withoutWord, withWord])).toEqual([2, 0, 1]);
  expect(orderFromPlayerWithWord([1, 2, 0], [withoutWord, withWord, withWord])).toEqual([1, 2, 0]);
});

test('each lap gives one turn to each player', () => {
  expect(turnsOfPlayers([1, 0], 2)).toEqual([
    { indexOfPlayer: 1, lap: 1, countOfLaps: 2 },
    { indexOfPlayer: 0, lap: 1, countOfLaps: 2 },
    { indexOfPlayer: 1, lap: 2, countOfLaps: 2 },
    { indexOfPlayer: 0, lap: 2, countOfLaps: 2 },
  ]);
});
