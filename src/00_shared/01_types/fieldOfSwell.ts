export interface LayerOfSwell {
  shareOfHeight: number;
  wavelength: number;
  speed: number;
  amplitude: number;
  phase: number;
  progress: number;
  isGlossy: boolean;
}

export interface RippleOfSwell {
  x: number;
  seconds: number;
}

export interface PulseOfSwell {
  seconds: number;
}

export interface FieldOfSwell {
  width: number;
  height: number;
  layers: LayerOfSwell[];
  ripples: RippleOfSwell[];
  pulses: PulseOfSwell[];
}
