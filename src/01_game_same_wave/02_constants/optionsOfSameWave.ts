import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';

export const OPTIONS_OF_SAME_WAVE: OptionOfGame[] = [
  { id: 'countOfLaps', values: [1, 2, 3], defaultValue: 2 },
  { id: 'widthOfZone', values: [12, 8, 4], defaultValue: 8 },
];
