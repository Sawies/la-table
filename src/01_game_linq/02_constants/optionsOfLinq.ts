import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';

export const OPTIONS_OF_LINQ: OptionOfGame[] = [
  { id: 'countOfSpies', values: [1, 2, 3, COUNT_AT_RANDOM], defaultValue: 2 },
  { id: 'areRolesSecret', values: [0, 1], defaultValue: 0 },
  { id: 'hasFooledSpy', values: [0, 1], defaultValue: 0, onlyWhen: { id: 'areRolesSecret', value: 0 } },
  { id: 'countOfLaps', values: [1, 2, 3], defaultValue: 1 },
];
