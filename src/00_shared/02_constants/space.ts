import type { BlobOfSpace } from '@/00_shared/01_types/fieldOfSpace.ts';

export const COUNT_OF_BODIES = 6;
export const GRAVITY = 2600;
export const MASS_OF_STAR = 3600;
export const SOFTENING_OF_BODIES = 24;
export const SOFTENING_OF_STAR = 70;
export const PADDING_OF_REPULSION = 10;
export const STRENGTH_OF_BODY_REPULSION = 1400;
export const DISTANCE_OF_STAR_REPULSION = 70;
export const STRENGTH_OF_STAR_REPULSION = 2400;
export const MAXIMUM_SPEED = 260;
export const MAXIMUM_ACCELERATION = 900;
export const SHARE_OF_SCREEN_FOR_ORBIT = 0.44;
export const MINIMUM_DISTANCE_OF_ORBIT = 60;
export const PULL_BACK_LINEAR = 18;
export const PULL_BACK_QUADRATIC = 0.08;
export const RATE_OF_STAR_FOLLOW = 0.001;
export const STEPS_PER_FRAME = 3;
export const MAXIMUM_LENGTH_OF_TRAIL = 26;
export const MINIMUM_KICK = 90;
export const MAXIMUM_KICK = 240;

export const CHANNELS_OF_BODIES = [
  '94, 200, 255',
  '255, 111, 174',
  '255, 184, 77',
  '143, 107, 255',
  '77, 255, 176',
  '255, 94, 94',
];

export const BLOBS_OF_SPACE: BlobOfSpace[] = [
  {
    shareOfWidth: 0.12,
    shareOfHeight: 0.85,
    speed: 0.021,
    phase: 0,
    channels: '94, 200, 255',
    squishX: 1.3,
    squishY: 0.75,
  },
  {
    shareOfWidth: 0.9,
    shareOfHeight: 0.12,
    speed: 0.017,
    phase: 2.4,
    channels: '143, 107, 255',
    squishX: 0.85,
    squishY: 1.2,
  },
  {
    shareOfWidth: 0.72,
    shareOfHeight: 0.68,
    speed: 0.014,
    phase: 4.1,
    channels: '255, 111, 174',
    squishX: 1.1,
    squishY: 0.9,
  },
];
export const OPACITY_OF_BLOB = 0.09;
export const SHARE_OF_BLOB_DRIFT = 0.06;
export const SHARE_OF_BLOB_RADIUS = 0.55;
export const OPACITY_OF_TRAIL = 0.22;
export const OPACITY_OF_GLOW = 0.35;
export const SCALE_OF_GLOW = 3.2;
export const SIZE_OF_TRAIL_DOT = 1.5;
