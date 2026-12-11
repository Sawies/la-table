export type KindOfApple = 'red' | 'green';

export interface Segment {
  x: number;
  y: number;
  previousX: number;
  previousY: number;
}

export interface Worm {
  body: Segment[];
  directionX: number;
  directionY: number;
  stepsBeforeTurn: number;
  indexOfColor: number;
  kindOfBounce: KindOfApple | null;
  secondsOfBounce: number;
}

export interface Apple {
  x: number;
  y: number;
  secondsLeft: number;
  kind: KindOfApple;
}

export interface FieldOfWorms {
  columns: number;
  rows: number;
  worms: Worm[];
  apples: Apple[];
  secondsSinceMove: number;
  secondsBeforeNextApple: number;
}
