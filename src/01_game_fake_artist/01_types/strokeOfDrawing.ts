import type { Point } from '@/00_shared/01_types/point.ts';

export interface StrokeOfDrawing {
  color: string;
  points: Point[];
}
