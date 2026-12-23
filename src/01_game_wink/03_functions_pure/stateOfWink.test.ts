import { expect, test } from 'bun:test';
import type { IdOfRoleOfWink } from '@/01_game_wink/01_types/textsOfWink.ts';
import {
  accuse,
  fallAsleep,
  goOn,
  indexesOfWinners,
  makeStateOfWink,
} from '@/01_game_wink/03_functions_pure/stateOfWink.ts';

const ROLES: IdOfRoleOfWink[] = ['player', 'sandman', 'player', 'player', 'player'];
const START = makeStateOfWink(ROLES, [0, 1, 2, 3, 4]);

test('the players win when the sandman is unmasked, even the sleeping ones', () => {
  const state = goOn(accuse(fallAsleep(START, 0), [2], 1));
  expect(state.phase).toBe('finished');
  expect(state.winners).toBe('players');
  expect(indexesOfWinners(state)).toEqual([0, 2, 3, 4]);
});

test('a wrong accusation puts every accuser to sleep', () => {
  const answered = accuse(START, [2, 3], 0);
  expect(answered.phase).toBe('answer');
  expect(answered.playersAwake).toEqual([0, 1, 4]);
  expect(goOn(answered).phase).toBe('talk');
});

test('the sandman wins when one player is still awake', () => {
  const state = fallAsleep(fallAsleep(fallAsleep(START, 0), 2), 3);
  expect(state.phase).toBe('finished');
  expect(state.winners).toBe('sandmen');
  expect(indexesOfWinners(state)).toEqual([1]);
});

test('a sandman who accuses wrongly falls asleep and loses', () => {
  expect(goOn(accuse(START, [1], 0)).winners).toBe('players');
});

test('with two sandmen, both must be unmasked', () => {
  const start = makeStateOfWink(
    ['sandman', 'sandman', 'player', 'player', 'player', 'player', 'player'],
    [0, 1, 2, 3, 4, 5, 6]
  );
  const first = goOn(accuse(start, [2], 0));
  expect(first.phase).toBe('talk');
  expect(goOn(accuse(first, [2], 1)).winners).toBe('players');
});
