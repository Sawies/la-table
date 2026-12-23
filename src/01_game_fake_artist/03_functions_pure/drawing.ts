import type { Point } from '@/00_shared/01_types/point.ts';
import type { FrameOfDrawing, SizeOfSheet } from '@/01_game_fake_artist/01_types/frameOfDrawing.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { MARGIN_AROUND_DRAWING } from '@/01_game_fake_artist/02_constants/sheetOfDrawing.ts';

export function middleOfPoints(first: Point, second: Point): Point {
  return { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
}

export function distanceOfPoints(first: Point, second: Point): number {
  return Math.hypot(second.x - first.x, second.y - first.y);
}

export function frameOfFullSheet(): FrameOfDrawing {
  return { scale: 1, left: 0, top: 0 };
}

export function frameOfWholeDrawing(size: SizeOfSheet, strokes: StrokeOfDrawing[]): FrameOfDrawing {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const { points } of strokes) {
    for (const { x, y } of points) {
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
  }
  if (left === Infinity) return frameOfFullSheet();
  const width = right - left + 2 * MARGIN_AROUND_DRAWING;
  const height = bottom - top + 2 * MARGIN_AROUND_DRAWING;
  const scale = Math.min(1, size.width / width, size.height / height);
  return {
    scale,
    left: (size.width - (left + right) * scale) / 2,
    top: (size.height - (top + bottom) * scale) / 2,
  };
}
