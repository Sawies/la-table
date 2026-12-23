import type { Point } from '@/00_shared/01_types/point.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';

const DEGREES_OF_ALL_HUES = 360;

function textOfPoint(point: Point): string {
  return point.x.toFixed(1) + ',' + point.y.toFixed(1);
}

export function hasStrokeOfTurn(strokes: StrokeOfDrawing[], indexOfTurn: number): boolean {
  for (const stroke of strokes) {
    if (stroke.indexOfTurn === indexOfTurn) return true;
  }
  return false;
}

export function startStroke(
  strokes: StrokeOfDrawing[],
  indexOfTurn: number,
  indexOfPlayer: number,
  point: Point
): StrokeOfDrawing[] {
  if (hasStrokeOfTurn(strokes, indexOfTurn)) return strokes;
  const path = 'M' + textOfPoint(point) + 'L' + textOfPoint(point);
  return [...strokes, { indexOfTurn, indexOfPlayer, path }];
}

export function extendLastStroke(strokes: StrokeOfDrawing[], point: Point): StrokeOfDrawing[] {
  const last = strokes.at(-1);
  if (last === undefined) return strokes;
  return strokes.with(-1, { ...last, path: last.path + 'L' + textOfPoint(point) });
}

export function eraseStrokeOfTurn(strokes: StrokeOfDrawing[], indexOfTurn: number): StrokeOfDrawing[] {
  const strokesLeft: StrokeOfDrawing[] = [];
  for (const stroke of strokes) {
    if (stroke.indexOfTurn !== indexOfTurn) strokesLeft.push(stroke);
  }
  return strokesLeft;
}

export function hueOfPlayer(indexOfPlayer: number, countOfPlayers: number): number {
  return Math.round((indexOfPlayer * DEGREES_OF_ALL_HUES) / countOfPlayers);
}
