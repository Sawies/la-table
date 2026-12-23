import { expect, test } from 'bun:test';
import type { DuoOfPlayers } from '@/01_game_signs/01_types/stateOfSigns.ts';
import { callDuo, goOn, makeStateOfSigns } from '@/01_game_signs/03_functions_pure/stateOfSigns.ts';

const DUOS: DuoOfPlayers[] = [
  [0, 3],
  [1, 4],
];
const ORDER = [0, 1, 2, 3, 4, 5];

test('a partner who finds their partner makes both win', () => {
  const state = callDuo(makeStateOfSigns(DUOS, ORDER), 3, [3, 0]);
  expect(state.lastCall?.isRight).toBe(true);
  expect(state.winners).toEqual([3, 0]);
  expect(state.playersLeft).toEqual([1, 2, 4, 5]);
  expect(goOn(state).phase).toBe('talk');
});

test('a player who unmasks a duo wins alone, once', () => {
  const first = goOn(callDuo(makeStateOfSigns(DUOS, ORDER), 2, [0, 3]));
  const second = goOn(callDuo(first, 2, [4, 1]));
  expect(second.winners).toEqual([2]);
  expect(second.phase).toBe('finished');
});

test('a wrong call silences the caller, who can still be part of a duo', () => {
  const state = goOn(callDuo(makeStateOfSigns(DUOS, ORDER), 0, [0, 1]));
  expect(state.callersLeft).not.toContain(0);
  expect(state.playersLeft).toContain(0);
  expect(callDuo(state, 0, [0, 3])).toBe(state);
  expect(callDuo(state, 3, [0, 3]).winners).toEqual([0, 3]);
});

test('the round stops when nobody can call any more', () => {
  let state = makeStateOfSigns([[0, 1]], [0, 1, 2]);
  for (const indexOfCaller of [0, 1, 2]) {
    state = goOn(callDuo(state, indexOfCaller, [1, 2]));
  }
  expect(state.phase).toBe('finished');
  expect(state.winners).toEqual([]);
});

test('the last two players are too obvious: the round stops', () => {
  const state = goOn(
    callDuo(
      makeStateOfSigns(
        [
          [0, 1],
          [2, 3],
        ],
        [0, 1, 2, 3]
      ),
      0,
      [0, 1]
    )
  );
  expect(state.phase).toBe('finished');
  expect(state.winners).toEqual([0, 1]);
});
