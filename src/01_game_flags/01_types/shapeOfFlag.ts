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

export type ShapeOfFlag = RectangleOfFlag | CircleOfFlag | PolygonOfFlag;
