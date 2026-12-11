import type { Point } from '@/00_shared/01_types/point.ts';

export interface BodyOfSpace {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  mass: number;
  radius: number;
  rgb: string;
  trail: Point[];
}

export interface BlobOfSpace {
  shareOfWidth: number;
  shareOfHeight: number;
  speed: number;
  phase: number;
  rgb: string;
  squishX: number;
  squishY: number;
}

export interface FieldOfSpace {
  width: number;
  height: number;
  seconds: number;
  star: Point;
  target: Point;
  bodies: BodyOfSpace[];
}
