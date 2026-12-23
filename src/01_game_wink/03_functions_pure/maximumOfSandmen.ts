import { COUNT_OF_PLAYERS_FOR_ONE_SANDMAN, MAXIMUM_COUNT_OF_SANDMEN } from '@/01_game_wink/02_constants/rulesOfWink.ts';

export function maximumOfSandmen(countOfPlayers: number): number {
  return Math.min(MAXIMUM_COUNT_OF_SANDMEN, Math.floor((countOfPlayers - 1) / COUNT_OF_PLAYERS_FOR_ONE_SANDMAN));
}
