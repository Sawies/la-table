import { MAXIMUM_COUNT_OF_DUOS } from '@/01_game_signs/02_constants/rulesOfSigns.ts';

export function maximumOfDuos(countOfPlayers: number): number {
  return Math.min(MAXIMUM_COUNT_OF_DUOS, Math.floor(countOfPlayers / 2));
}
