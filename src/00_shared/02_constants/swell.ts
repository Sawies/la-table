import type { LayerOfSwell } from '@/00_shared/01_types/fieldOfSwell.ts';

export const LAYERS_OF_SWELL: LayerOfSwell[] = [
  { shareOfHeight: 0.66, wavelength: 520, speed: 34, amplitude: 26, phase: 0, progress: 0, isGlossy: true },
  { shareOfHeight: 0.76, wavelength: 360, speed: 52, amplitude: 20, phase: 2.1, progress: 0, isGlossy: false },
  { shareOfHeight: 0.86, wavelength: 640, speed: 20, amplitude: 30, phase: 4.4, progress: 0, isGlossy: false },
];
export const OPACITIES_OF_LAYERS = [0.24, 0.17, 0.12];
export const OPACITY_OF_GLOSS = 0.35;
export const SECONDS_OF_RIPPLE = 1.6;
export const SPREAD_OF_RIPPLE = 520;
export const WIDTH_OF_RIPPLE_RING = 90;
export const LIFT_OF_RIPPLE = 34;
export const MAXIMUM_COUNT_OF_RIPPLES = 8;
export const SECONDS_OF_PULSE = 2.2;
export const SHARE_OF_PULSE_RISING = 0.22;
export const BOOST_OF_PULSE = 1.8;
export const SPACE_BETWEEN_POINTS = 8;
export const MARGIN_OF_SWELL = 80;
export const SHARE_OF_AMPLITUDE_AT_REST = 0.75;
