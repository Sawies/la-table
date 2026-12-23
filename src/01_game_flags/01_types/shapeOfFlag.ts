interface RectangleOfFlag {
  kind: 'rectangle';
  color: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CircleOfFlag {
  kind: 'circle';
  color: string;
  x: number;
  y: number;
  radius: number;
}

interface PolygonOfFlag {
  kind: 'polygon';
  color: string;
  points: string;
}

interface PathOfFlag {
  kind: 'path';
  color: string;
  path: string;
  x: number;
  y: number;
  scale: number;
}

interface LineOfFlag {
  kind: 'line';
  color: string;
  path: string;
  width: number;
}

export type ShapeOfFlag = RectangleOfFlag | CircleOfFlag | PolygonOfFlag | PathOfFlag | LineOfFlag;
