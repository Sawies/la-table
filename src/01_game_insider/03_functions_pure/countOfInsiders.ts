import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { COUNTS_OF_INSIDERS, EVERY_PLAYER_IS_INSIDER } from '@/01_game_insider/02_constants/rulesOfInsider.ts';

export function countOfInsiders(countChosen: number, countOfPlayers: number, random: () => number): number {
  const count = countChosen === COUNT_AT_RANDOM ? pickOne(COUNTS_OF_INSIDERS, random) : countChosen;
  const countWithoutMaster = countOfPlayers - 1;
  return count === EVERY_PLAYER_IS_INSIDER ? countWithoutMaster : count;
}
