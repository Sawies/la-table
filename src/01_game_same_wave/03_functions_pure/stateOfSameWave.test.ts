import { expect, test } from 'bun:test';
import { turnsOfPlayers } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import type { StateOfSameWave } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import { SCALES_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/scalesOfSameWave.ts';
import {
  changeScale,
  goToNextTurn,
  hideTarget,
  indexOfVerdict,
  makeStateOfSameWave,
  maximumOfPoints,
  moveNeedle,
  pointsOfPlayers,
  revealTarget,
  scalesToPlay,
  seeTarget,
  totalOfPoints,
} from '@/01_game_same_wave/03_functions_pure/stateOfSameWave.ts';

const MIDDLE = () => 0.5;

function newGame(countOfPlayers: number, countOfLaps: number): StateOfSameWave {
  const turns = turnsOfPlayers([...Array(countOfPlayers).keys()], countOfLaps);
  const { picks } = scalesToPlay('french', turns.length, [], MIDDLE);
  return makeStateOfSameWave(turns, picks, 8, MIDDLE);
}

function afterOneTurn(state: StateOfSameWave, positionOfNeedle: number): StateOfSameWave {
  return goToNextTurn(revealTarget(moveNeedle(hideTarget(seeTarget(state)), positionOfNeedle)));
}

test('everyone gives a clue, then the game ends', () => {
  let state = newGame(3, 1);
  const target = state.targets[0];
  state = afterOneTurn(state, target);
  expect(state.phase).toBe('passing');
  expect(state.indexOfTurn).toBe(1);
  state = afterOneTurn(state, target + 5);
  state = afterOneTurn(state, 0);
  expect(state.phase).toBe('finished');
  expect(state.pointsOfTurns).toEqual([4, 3, 0]);
  expect(pointsOfPlayers(state, 3)).toEqual([4, 3, 0]);
  expect(totalOfPoints(state)).toBe(7);
  expect(maximumOfPoints(state)).toBe(12);
});

test('the needle only moves once the target is hidden, and starts from the middle', () => {
  const looking = seeTarget(newGame(2, 1));
  expect(moveNeedle(looking, 10)).toBe(looking);
  expect(hideTarget(looking).positionOfNeedle).toBe(50);
});

test('another line brings a scale that is not in the game', () => {
  const looking = seeTarget(newGame(4, 2));
  const changed = changeScale(looking, SCALES_OF_SAME_WAVE.french, MIDDLE);
  expect(looking.scales).not.toContain(changed.scales[0]);
  expect(changed.scales.slice(1)).toEqual(looking.scales.slice(1));
});

test('a table with more turns than scales plays every scale once', () => {
  const state = newGame(SCALES_OF_SAME_WAVE.french.length + 1, 1);
  expect(state.turns.length).toBe(SCALES_OF_SAME_WAVE.french.length);
  const looking = seeTarget(state);
  expect(changeScale(looking, SCALES_OF_SAME_WAVE.french, MIDDLE)).toBe(looking);
});

test('the verdict goes from the worst to the best', () => {
  const state = newGame(2, 1);
  const target = state.targets[0];
  expect(indexOfVerdict(afterOneTurn(afterOneTurn(state, 0), 0), 4)).toBe(0);
  expect(indexOfVerdict(afterOneTurn(afterOneTurn(state, 0), target), 4)).toBe(2);
  expect(indexOfVerdict(afterOneTurn(afterOneTurn(state, target), target), 4)).toBe(3);
});
