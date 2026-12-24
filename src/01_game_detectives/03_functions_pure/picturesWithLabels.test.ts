import { expect, test } from 'bun:test';
import { picturesWithLabels } from '@/01_game_detectives/03_functions_pure/picturesWithLabels.ts';

test('each picture is named by its place, counted from 1', () => {
  expect(picturesWithLabels(['cat', 'boat'], 'Picture {position}')).toEqual([
    { picture: 'cat', label: 'Picture 1' },
    { picture: 'boat', label: 'Picture 2' },
  ]);
});
