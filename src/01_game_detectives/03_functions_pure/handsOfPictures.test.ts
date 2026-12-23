import { expect, test } from 'bun:test';
import { NAMES_OF_PAINTINGS } from '@/01_game_detectives/02_constants/namesOfPaintings.ts';
import { handsOfPictures } from '@/01_game_detectives/03_functions_pure/handsOfPictures.ts';

test('Detectives: each turn gets its own hand of pictures', () => {
  const hands = handsOfPictures(16, 4, () => 0.5);
  expect(hands.length).toBe(16);
  for (const hand of hands) {
    expect(hand.length).toBe(4);
  }
});

test('Detectives: no picture comes back before the whole list is dealt', () => {
  const countOfHands = Math.floor(NAMES_OF_PAINTINGS.length / 6);
  const pictures = handsOfPictures(countOfHands, 6, () => 0.3).flat();
  expect(new Set(pictures).size).toBe(countOfHands * 6);
});

test('Detectives: a hand never shows the same picture twice, even in a long game', () => {
  for (const hand of handsOfPictures(36, 6, () => 0.6)) {
    expect(new Set(hand).size).toBe(6);
  }
});
