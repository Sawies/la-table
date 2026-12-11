export interface Leaf {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  terminalSpeed: number;
  size: number;
  zigzagPhase: number;
  zigzagFrequency: number;
  zigzagAmplitude: number;
  flutterPhase: number;
  flutterSpeed: number;
  angle: number;
  spin: number;
  hue: number;
  isLanded: boolean;
  secondsSinceLanding: number;
  landedFromX: number;
  landedFromY: number;
  landedFromAngle: number;
  restX: number;
  restY: number;
}

export interface FieldOfLeaves {
  width: number;
  height: number;
  seconds: number;
  leaves: Leaf[];
  heightsOfPiles: number[];
}
