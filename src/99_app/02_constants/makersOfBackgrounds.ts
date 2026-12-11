import type { MakerOfDrawing } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { NameOfAnimatedBackground } from '@/00_shared/01_types/nameOfBackground.ts';
import { makeDrawingOfRain } from '@/00_shared/04_functions_external/makeDrawingOfRain.ts';
import { makeDrawingOfWater } from '@/00_shared/04_functions_external/makeDrawingOfWater.ts';
import { makeDrawingOfWorms } from '@/00_shared/04_functions_external/makeDrawingOfWorms.ts';
import { makeDrawingOfParticles } from '@/00_shared/04_functions_external/makeDrawingOfParticles.ts';

export const MAKERS_OF_BACKGROUNDS: Record<NameOfAnimatedBackground, MakerOfDrawing> = {
  particles: makeDrawingOfParticles,
  worms: makeDrawingOfWorms,
  rain: makeDrawingOfRain,
  water: makeDrawingOfWater,
};
