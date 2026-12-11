import type { FieldOfSwell, LayerOfSwell, PulseOfSwell, RippleOfSwell } from '@/00_shared/01_types/fieldOfSwell.ts';
import type { Point } from '@/00_shared/01_types/point.ts';
import {
  BOOST_OF_PULSE,
  LAYERS_OF_SWELL,
  LIFT_OF_RIPPLE,
  MARGIN_OF_SWELL,
  MAXIMUM_COUNT_OF_RIPPLES,
  SECONDS_OF_PULSE,
  SECONDS_OF_RIPPLE,
  SHARE_OF_AMPLITUDE_AT_REST,
  SHARE_OF_PULSE_RISING,
  SPACE_BETWEEN_POINTS,
  SPREAD_OF_RIPPLE,
  WIDTH_OF_RIPPLE_RING,
} from '@/00_shared/02_constants/swell.ts';

function easeInOutCubic(progress: number): number {
  return progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

function easeOutQuad(progress: number): number {
  return 1 - (1 - progress) * (1 - progress);
}

function clampToOne(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function makeFieldOfSwell(width: number, height: number): FieldOfSwell {
  return { width, height, layers: LAYERS_OF_SWELL, ripples: [], pulses: [] };
}

export function addRippleToSwellAt(field: FieldOfSwell, x: number): FieldOfSwell {
  const ripples = [...field.ripples, { x, seconds: 0 }];
  while (ripples.length > MAXIMUM_COUNT_OF_RIPPLES) ripples.shift();
  return { ...field, ripples, pulses: [...field.pulses, { seconds: 0 }] };
}

export function energyOfSwell(field: FieldOfSwell): number {
  let energy = 1;
  for (const pulse of field.pulses) {
    const progress = clampToOne(pulse.seconds / SECONDS_OF_PULSE);
    const shape =
      progress < SHARE_OF_PULSE_RISING
        ? easeOutQuad(progress / SHARE_OF_PULSE_RISING)
        : 1 - easeInOutCubic((progress - SHARE_OF_PULSE_RISING) / (1 - SHARE_OF_PULSE_RISING));
    energy = Math.max(energy, 1 + shape * BOOST_OF_PULSE);
  }
  return energy;
}

function liftOfRippleAt(ripple: RippleOfSwell, x: number): number {
  const progress = clampToOne(ripple.seconds / SECONDS_OF_RIPPLE);
  if (progress >= 1) return 0;
  const fade = 1 - easeInOutCubic(progress);
  const radius = easeOutQuad(progress) * SPREAD_OF_RIPPLE;
  const distance = Math.abs(x - ripple.x);
  const ring = Math.exp(-Math.pow((distance - radius) / WIDTH_OF_RIPPLE_RING, 2));
  return ring * fade * LIFT_OF_RIPPLE;
}

function liftOfRipplesAt(ripples: RippleOfSwell[], x: number): number {
  let lift = 0;
  for (const ripple of ripples) {
    lift = Math.max(lift, liftOfRippleAt(ripple, x));
  }
  return lift;
}

export function pointsOfLayerOfSwell(field: FieldOfSwell, layer: LayerOfSwell): Point[] {
  const energy = energyOfSwell(field);
  const amplitude = layer.amplitude * (SHARE_OF_AMPLITUDE_AT_REST + (1 - SHARE_OF_AMPLITUDE_AT_REST) * energy);
  const yOfRest = field.height * layer.shareOfHeight;
  const points: Point[] = [];
  for (let x = -MARGIN_OF_SWELL; x <= field.width + MARGIN_OF_SWELL; x += SPACE_BETWEEN_POINTS) {
    const position = x / layer.wavelength + layer.progress + layer.phase;
    points.push({ x, y: yOfRest - Math.sin(position * Math.PI * 2) * amplitude - liftOfRipplesAt(field.ripples, x) });
  }
  return points;
}

export function stepFieldOfSwell(field: FieldOfSwell, seconds: number): FieldOfSwell {
  const energy = energyOfSwell(field);
  const layers: LayerOfSwell[] = [];
  for (const layer of field.layers) {
    layers.push({ ...layer, progress: layer.progress + (seconds * layer.speed * energy) / layer.wavelength });
  }
  const ripples: RippleOfSwell[] = [];
  for (const ripple of field.ripples) {
    if (ripple.seconds + seconds < SECONDS_OF_RIPPLE) ripples.push({ ...ripple, seconds: ripple.seconds + seconds });
  }
  const pulses: PulseOfSwell[] = [];
  for (const pulse of field.pulses) {
    if (pulse.seconds + seconds < SECONDS_OF_PULSE) pulses.push({ seconds: pulse.seconds + seconds });
  }
  return { ...field, layers, ripples, pulses };
}
