export interface Point {
  x: number;
  y: number;
}

export interface Drop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
}

export interface Bolt {
  main: Point[];
  branches: Point[][];
  seconds: number;
}

export interface Flash {
  seconds: number;
}

export interface FieldOfRain {
  width: number;
  height: number;
  drops: Drop[];
  bolts: Bolt[];
  flashes: Flash[];
}
