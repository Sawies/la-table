import { expect, test } from 'bun:test';
import { WITHOUT_TURNS } from '@/00_shared/02_constants/options.ts';
import {
  orderFromRandomPlayer,
  turnsOfPlayers,
  turnsWithOneMoreLap,
} from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';

test('the order starts from a random player and goes around the table', () => {
  expect(orderFromRandomPlayer(4, () => 0)).toEqual([0, 1, 2, 3]);
  expect(orderFromRandomPlayer(4, () => 0.5)).toEqual([2, 3, 0, 1]);
  expect(orderFromRandomPlayer(4, () => 0.99)).toEqual([3, 0, 1, 2]);
});

test('each lap gives one turn to each player', () => {
  expect(turnsOfPlayers([1, 0], 2)).toEqual([
    { indexOfPlayer: 1, lap: 1, countOfLaps: 2 },
    { indexOfPlayer: 0, lap: 1, countOfLaps: 2 },
    { indexOfPlayer: 1, lap: 2, countOfLaps: 2 },
    { indexOfPlayer: 0, lap: 2, countOfLaps: 2 },
  ]);
  expect(turnsOfPlayers([0, 1], WITHOUT_TURNS)).toEqual([]);
});

test('one more lap gives the same turns as if it was chosen from the start', () => {
  expect(turnsWithOneMoreLap(turnsOfPlayers([2, 0, 1], 1))).toEqual(turnsOfPlayers([2, 0, 1], 2));
  expect(turnsWithOneMoreLap(turnsOfPlayers([2, 0, 1], 2))).toEqual(turnsOfPlayers([2, 0, 1], 3));
});
