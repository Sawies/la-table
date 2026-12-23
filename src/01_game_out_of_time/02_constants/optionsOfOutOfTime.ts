import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';

export const OPTIONS_OF_OUT_OF_TIME: OptionOfGame[] = [
  { id: 'countOfWords', values: [10, 20, 30, 40], defaultValue: 20 },
  { id: 'secondsOfTurn', values: [20, 30, 45, 60], defaultValue: 30 },
  { id: 'countOfRounds', values: [3, 4], defaultValue: 3 },
];
