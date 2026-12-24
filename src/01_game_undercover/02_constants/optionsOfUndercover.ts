import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNTS_OF_HIDDEN_ROLE } from '@/00_shared/02_constants/hiddenRoles.ts';

export const OPTIONS_OF_UNDERCOVER: OptionOfGame[] = [
  { id: 'countOfWrongWords', values: COUNTS_OF_HIDDEN_ROLE, defaultValue: 1 },
  { id: 'countOfPlayersWithoutWord', values: COUNTS_OF_HIDDEN_ROLE, defaultValue: 0 },
];
