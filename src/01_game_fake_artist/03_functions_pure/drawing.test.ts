import { expect, test } from 'bun:test';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { frameOfFullSheet, frameOfWholeDrawing } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';

const SIZE = { width: 300, height: 300 };

function strokeBetween(start: number, end: number): StrokeOfDrawing {
  return {
    color: 'white',
    points: [
      { x: start, y: start },
      { x: end, y: end },
    ],
  };
}

test('a small drawing keeps its size and goes to the middle', () => {
  const { scale, left, top } = frameOfWholeDrawing(SIZE, [strokeBetween(0, 100)]);
  expect(scale).toBe(1);
  expect({ left, top }).toEqual({ left: 100, top: 100 });
});

test('a big drawing shrinks until every stroke is visible', () => {
  const { scale, left, top } = frameOfWholeDrawing(SIZE, [strokeBetween(0, 400), strokeBetween(500, 900)]);
  expect(scale).toBeLessThan(1);
  for (const place of [left, top, left + 900 * scale, top + 900 * scale]) {
    expect(place).toBeGreaterThanOrEqual(0);
    expect(place).toBeLessThanOrEqual(300);
  }
});

test('an empty sheet has nothing to fit', () => {
  expect(frameOfWholeDrawing(SIZE, [])).toEqual(frameOfFullSheet());
});
