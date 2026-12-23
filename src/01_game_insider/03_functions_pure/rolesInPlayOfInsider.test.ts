import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { rolesInPlayOfInsider } from '@/01_game_insider/03_functions_pure/rolesInPlayOfInsider.ts';

test('Insider: only the roles that can be dealt are explained', () => {
  expect(rolesInPlayOfInsider({ countOfInsiders: 0, hasWitness: 0 })).toEqual(['master', 'player']);
  expect(rolesInPlayOfInsider({ countOfInsiders: COUNT_AT_RANDOM, hasWitness: 1 })).toEqual([
    'master',
    'insider',
    'player',
    'witness',
  ]);
});
