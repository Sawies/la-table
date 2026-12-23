import { expect, test } from 'bun:test';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { COLORS_OF_ARTISTS } from '@/01_game_fake_artist/02_constants/colorsOfArtists.ts';
import {
  colorOfArtist,
  hasStrokeOfTurn,
  pointInsideSheet,
  strokesWithoutLastOfTurn,
  strokesWithoutTurn,
} from '@/01_game_fake_artist/03_functions_pure/drawing.ts';

function strokeOfTurn(indexOfTurn: number): StrokeOfDrawing {
  return { indexOfTurn, color: colorOfArtist(indexOfTurn), points: [{ x: indexOfTurn, y: 0 }] };
}

const STROKES = [strokeOfTurn(0), strokeOfTurn(1), strokeOfTurn(1)];

test('a turn can only undo once it has drawn', () => {
  expect(hasStrokeOfTurn(STROKES, 1)).toBe(true);
  expect(hasStrokeOfTurn(STROKES, 2)).toBe(false);
  expect(hasStrokeOfTurn([], 0)).toBe(false);
});

test('undo removes the last stroke, but never the stroke of another player', () => {
  const once = strokesWithoutLastOfTurn(STROKES, 1);
  const twice = strokesWithoutLastOfTurn(once, 1);
  expect(once.length).toBe(2);
  expect(twice).toEqual([strokeOfTurn(0)]);
  expect(strokesWithoutLastOfTurn(twice, 1)).toBe(twice);
});

test('erasing a turn keeps the drawing of the others', () => {
  expect(strokesWithoutTurn(STROKES, 1)).toEqual([strokeOfTurn(0)]);
});

test('a finger that leaves the sheet draws along its edge', () => {
  expect(pointInsideSheet({ x: -20, y: 900 })).toEqual({ x: 0, y: 400 });
  expect(pointInsideSheet({ x: 10, y: 20 })).toEqual({ x: 10, y: 20 });
});

test('twelve players have twelve different colors', () => {
  const colors = new Set<string>();
  for (let index = 0; index < 12; index += 1) colors.add(colorOfArtist(index));
  expect(colors.size).toBe(12);
  expect(colorOfArtist(COLORS_OF_ARTISTS.length)).toBe(colorOfArtist(0));
});
