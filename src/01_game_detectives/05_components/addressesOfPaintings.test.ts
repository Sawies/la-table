import { expect, test } from 'bun:test';
import { NAMES_OF_PAINTINGS } from '@/01_game_detectives/02_constants/namesOfPaintings.ts';
import { ADDRESSES_OF_PAINTINGS } from '@/01_game_detectives/05_components/addressesOfPaintings.ts';

test('Detectives: every painting of the list has its picture, and nothing more', () => {
  expect(Object.keys(ADDRESSES_OF_PAINTINGS).toSorted()).toEqual(NAMES_OF_PAINTINGS.toSorted());
});
