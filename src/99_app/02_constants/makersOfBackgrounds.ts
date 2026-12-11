import type { EventOfTap, MakerOfDrawing } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { NameOfAnimatedBackground } from '@/00_shared/01_types/nameOfBackground.ts';
import { makeDrawingOfLeaves } from '@/00_shared/04_functions_external/makeDrawingOfLeaves.ts';
import { makeDrawingOfRain } from '@/00_shared/04_functions_external/makeDrawingOfRain.ts';
import { makeDrawingOfSpace } from '@/00_shared/04_functions_external/makeDrawingOfSpace.ts';
import { makeDrawingOfWater } from '@/00_shared/04_functions_external/makeDrawingOfWater.ts';
import { makeDrawingOfSwell } from '@/00_shared/04_functions_external/makeDrawingOfSwell.ts';
import { makeDrawingOfWorms } from '@/00_shared/04_functions_external/makeDrawingOfWorms.ts';
import { makeDrawingOfParticles } from '@/00_shared/04_functions_external/makeDrawingOfParticles.ts';

export const MAKERS_OF_BACKGROUNDS: Record<NameOfAnimatedBackground, MakerOfDrawing> = {
  particles: makeDrawingOfParticles,
  worms: makeDrawingOfWorms,
  rain: makeDrawingOfRain,
  water: makeDrawingOfWater,
  space: makeDrawingOfSpace,
  leaves: makeDrawingOfLeaves,
  swell: makeDrawingOfSwell,
};

export const EVENTS_OF_TAPS: Record<NameOfAnimatedBackground, EventOfTap> = {
  particles: 'click',
  worms: 'click',
  rain: 'click',
  water: 'click',
  space: 'pointerdown',
  leaves: 'click',
  swell: 'pointerdown',
};
