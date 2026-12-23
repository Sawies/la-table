import type { Point } from '@/00_shared/01_types/point.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { COLORS_OF_ARTISTS } from '@/01_game_fake_artist/02_constants/colorsOfArtists.ts';
import { HEIGHT_OF_SHEET, WIDTH_OF_SHEET } from '@/01_game_fake_artist/02_constants/sheetOfDrawing.ts';

export function colorOfArtist(indexOfPlayer: number): string {
  return COLORS_OF_ARTISTS[indexOfPlayer % COLORS_OF_ARTISTS.length];
}

export function middleOfPoints(first: Point, second: Point): Point {
  return { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
}

export function distanceOfPoints(first: Point, second: Point): number {
  return Math.hypot(second.x - first.x, second.y - first.y);
}

export function pointInsideSheet(point: Point): Point {
  return {
    x: Math.min(Math.max(point.x, 0), WIDTH_OF_SHEET),
    y: Math.min(Math.max(point.y, 0), HEIGHT_OF_SHEET),
  };
}

export function hasStrokeOfTurn(strokes: StrokeOfDrawing[], indexOfTurn: number): boolean {
  return strokes.at(-1)?.indexOfTurn === indexOfTurn;
}

export function strokesWithoutLastOfTurn(strokes: StrokeOfDrawing[], indexOfTurn: number): StrokeOfDrawing[] {
  if (!hasStrokeOfTurn(strokes, indexOfTurn)) return strokes;
  return strokes.slice(0, -1);
}

export function strokesWithoutTurn(strokes: StrokeOfDrawing[], indexOfTurn: number): StrokeOfDrawing[] {
  const strokesLeft: StrokeOfDrawing[] = [];
  for (const stroke of strokes) {
    if (stroke.indexOfTurn !== indexOfTurn) strokesLeft.push(stroke);
  }
  return strokesLeft;
}
