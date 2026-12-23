import { expect, test } from 'bun:test';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import type { StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import { makeStateOfFlags, showLetter, skipFlag } from '@/01_game_flags/03_functions_pure/stateOfFlags.ts';
import { viewOfFlag } from '@/01_game_flags/03_functions_pure/viewOfFlag.ts';

const FLAGS = [{ code: 'peru', name: 'Pérou' }];
const WHOLE_FLAG = '0 0 30 20';

function widthOfView(state: StateOfFlags): number {
  return Number(viewOfFlag(state).split(' ')[2]);
}

test('without the zoom, the whole flag shows', () => {
  expect(viewOfFlag(makeStateOfFlags(2, FLAGS, WITHOUT_TIME, 1, false))).toBe(WHOLE_FLAG);
});

test('with the zoom, each letter shows more of the flag, and the answer shows it all', () => {
  const start = makeStateOfFlags(2, FLAGS, WITHOUT_TIME, 1, true);
  const afterOneLetter = showLetter(start, () => 0);
  expect(widthOfView(start)).toBeCloseTo(9);
  expect(widthOfView(afterOneLetter)).toBeGreaterThan(widthOfView(start));
  expect(viewOfFlag(skipFlag(start))).toBe(WHOLE_FLAG);
});
