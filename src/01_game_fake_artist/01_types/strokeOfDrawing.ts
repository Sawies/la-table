import type { Point } from '@/00_shared/01_types/point.ts';

export interface StrokeOfDrawing {
  indexOfTurn: number;
  indexOfPlayer: number;
  points: Point[];
}
