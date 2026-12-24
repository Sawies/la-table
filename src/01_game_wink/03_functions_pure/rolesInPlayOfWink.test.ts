import { expect, test } from 'bun:test';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_WINK } from '@/01_game_wink/02_constants/optionsOfWink.ts';
import { rolesInPlayOfWink } from '@/01_game_wink/03_functions_pure/rolesInPlayOfWink.ts';

test('a small table never announces two sandmen', () => {
  const options = { ...valuesOfOptionsCompleted(OPTIONS_OF_WINK, undefined), countOfSandmen: 2 };
  expect(rolesInPlayOfWink('english', options, 5)[0].count).toBe('1');
  expect(rolesInPlayOfWink('english', options, 7)[0].count).toBe('2');
});

test('a small table with a random count of sandmen announces one', () => {
  const options = { ...valuesOfOptionsCompleted(OPTIONS_OF_WINK, undefined), countOfSandmen: COUNT_AT_RANDOM };
  expect(rolesInPlayOfWink('english', options, 6)[0].count).toBe('1');
  expect(rolesInPlayOfWink('english', options, 7)[0].count).toBe('🎲 At random');
});
