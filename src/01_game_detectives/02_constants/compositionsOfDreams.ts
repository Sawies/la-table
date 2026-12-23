import type { PlaceInPicture } from '@/01_game_detectives/01_types/pictureOfDream.ts';

interface CompositionOfDream {
  character: PlaceInPicture;
  firstThing: PlaceInPicture;
  secondThing: PlaceInPicture;
}

export const COMPOSITIONS_OF_DREAMS: CompositionOfDream[] = [
  {
    character: { left: 50, top: 56, size: 56, angle: 0 },
    firstThing: { left: 52, top: 19, size: 24, angle: -8 },
    secondThing: { left: 85, top: 82, size: 18, angle: 12 },
  },
  {
    character: { left: 46, top: 24, size: 22, angle: 0 },
    firstThing: { left: 50, top: 62, size: 56, angle: 0 },
    secondThing: { left: 84, top: 18, size: 18, angle: 15 },
  },
  {
    character: { left: 50, top: 28, size: 40, angle: 180 },
    firstThing: { left: 30, top: 76, size: 32, angle: 0 },
    secondThing: { left: 74, top: 74, size: 28, angle: -10 },
  },
  {
    character: { left: 27, top: 66, size: 40, angle: 0 },
    firstThing: { left: 73, top: 58, size: 46, angle: 6 },
    secondThing: { left: 48, top: 20, size: 20, angle: 0 },
  },
  {
    character: { left: 22, top: 84, size: 19, angle: 0 },
    firstThing: { left: 58, top: 40, size: 58, angle: -14 },
    secondThing: { left: 80, top: 84, size: 20, angle: 0 },
  },
  {
    character: { left: 50, top: 50, size: 34, angle: -24 },
    firstThing: { left: 20, top: 24, size: 28, angle: -18 },
    secondThing: { left: 80, top: 77, size: 30, angle: 20 },
  },
];
