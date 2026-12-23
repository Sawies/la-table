import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';

export const OPTIONS_OF_RUMOR: OptionOfGame[] = [
  { id: 'countOfLaps', values: [1, 2, 3], defaultValue: 1 },
  { id: 'countOfChoices', values: [2, 3, 5], defaultValue: 3 },
];
