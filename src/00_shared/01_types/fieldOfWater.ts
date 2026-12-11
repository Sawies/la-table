export interface Waves {
  columns: number;
  rows: number;
  current: Float32Array;
  previous: Float32Array;
  spare: Float32Array;
  rawGlints: Float32Array;
  smoothGlints: Float32Array;
}

export interface Fish {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  angle: number;
  seconds: number;
  cruiseSpeedX: number;
  scale: number;
  secondsSinceBounce: number;
}

export interface Crumb {
  x: number;
  y: number;
  seconds: number;
}

export interface FieldOfWater {
  width: number;
  height: number;
  waves: Waves;
  fish: Fish[];
  crumbs: Crumb[];
  angleOfLight: number;
  secondsOfShimmer: number;
  energyOfRipples: number;
}
