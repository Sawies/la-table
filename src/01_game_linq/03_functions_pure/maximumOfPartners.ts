import { MAXIMUM_COUNT_OF_PARTNERS } from '@/01_game_linq/02_constants/rulesOfLinq.ts';

export function maximumOfPartners(countOfPlayers: number): number {
  return Math.min(MAXIMUM_COUNT_OF_PARTNERS, countOfPlayers - 1);
}
