import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { MAXIMUM_COUNT_OF_PARTNERS } from '@/01_game_linq/02_constants/rulesOfLinq.ts';

export function maximumsOfOptionsOfLinq(countOfPlayers: number): ValuesOfOptions {
  return { countOfSpies: Math.min(MAXIMUM_COUNT_OF_PARTNERS, countOfPlayers - 1) };
}
