import { expect, test } from 'bun:test';
import { handsOfPictures } from '@/01_game_detectives/03_functions_pure/handsOfPictures.ts';

test('Detectives: each turn gets its own hand of pictures', () => {
  const hands = handsOfPictures(16, 4, () => 0.5);
  expect(hands.length).toBe(16);
  for (const hand of hands) {
    expect(hand.length).toBe(4);
  }
});

test('Detectives: a hand never shows the same emoji twice', () => {
  for (const number of [0, 0.3, 0.6, 0.99]) {
    for (const hand of handsOfPictures(36, 6, () => number)) {
      const emojis: string[] = [];
      for (const picture of hand) {
        for (const { emoji } of picture.emojis) {
          emojis.push(emoji);
        }
      }
      expect(new Set(emojis).size).toBe(18);
    }
  }
});
