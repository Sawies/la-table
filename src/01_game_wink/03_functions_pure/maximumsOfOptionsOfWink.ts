import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_OF_PLAYERS_FOR_ONE_SANDMAN, MAXIMUM_COUNT_OF_SANDMEN } from '@/01_game_wink/02_constants/rulesOfWink.ts';

export function maximumsOfOptionsOfWink(countOfPlayers: number): ValuesOfOptions {
  const countOfGroups = Math.floor((countOfPlayers - 1) / COUNT_OF_PLAYERS_FOR_ONE_SANDMAN);
  return { countOfSandmen: Math.min(MAXIMUM_COUNT_OF_SANDMEN, countOfGroups) };
}
