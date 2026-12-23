import { expect, test } from 'bun:test';
import {
  eraseStrokeOfTurn,
  extendLastStroke,
  hasStrokeOfTurn,
  hueOfPlayer,
  startStroke,
} from '@/01_game_fake_artist/03_functions_pure/drawing.ts';

test('a stroke starts as a dot, then follows the finger', () => {
  const dot = startStroke([], 0, 2, { x: 10, y: 20 });
  expect(dot).toEqual([{ indexOfTurn: 0, indexOfPlayer: 2, path: 'M10.0,20.0L10.0,20.0' }]);
  expect(extendLastStroke(dot, { x: 30, y: 40 })[0].path).toBe('M10.0,20.0L10.0,20.0L30.0,40.0');
});

test('one turn gives one stroke only', () => {
  const strokes = startStroke([], 0, 0, { x: 1, y: 1 });
  expect(startStroke(strokes, 0, 0, { x: 5, y: 5 })).toBe(strokes);
  expect(startStroke(strokes, 1, 1, { x: 5, y: 5 }).length).toBe(2);
});

test('erasing removes only the stroke of the turn', () => {
  const first = startStroke([], 0, 0, { x: 1, y: 1 });
  const both = startStroke(first, 1, 1, { x: 5, y: 5 });
  expect(eraseStrokeOfTurn(both, 1)).toEqual(first);
  expect(hasStrokeOfTurn(both, 1)).toBe(true);
  expect(hasStrokeOfTurn(first, 1)).toBe(false);
});

test('nothing to extend on an empty sheet', () => {
  expect(extendLastStroke([], { x: 1, y: 1 })).toEqual([]);
});

test('each player has their own color', () => {
  expect([hueOfPlayer(0, 4), hueOfPlayer(1, 4), hueOfPlayer(3, 4)]).toEqual([0, 90, 270]);
});
