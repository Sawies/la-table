import { MAXIMUM_COUNT_OF_INSIDERS, MINIMUM_COUNT_OF_OTHERS } from '@/01_game_insider/02_constants/rulesOfInsider.ts';

export function maximumOfInsiders(countOfPlayers: number): number {
  return Math.min(MAXIMUM_COUNT_OF_INSIDERS, countOfPlayers - MINIMUM_COUNT_OF_OTHERS);
}
