import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import {
  MAXIMUM_COUNT_OF_HIDDEN_ROLE,
  MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD,
} from '@/00_shared/02_constants/hiddenRoles.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';

export interface CountsOfHiddenRoles {
  countOfWrongWords: number;
  countOfPlayersWithoutWord: number;
}

export function hiddenRolesThatFitTheTable(options: ValuesOfOptions, countOfPlayers: number): CountsOfHiddenRoles {
  const countOfPlaces = countOfPlayers - MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD;
  const countOfWrongWords = Math.min(options.countOfWrongWords, countOfPlaces);
  const countOfPlacesLeft = countOfPlaces - Math.max(countOfWrongWords, 0);
  const countOfPlayersWithoutWord = Math.min(options.countOfPlayersWithoutWord, countOfPlacesLeft);
  return { countOfWrongWords, countOfPlayersWithoutWord };
}

export function countsOfHiddenRoles(
  options: ValuesOfOptions,
  countOfPlayers: number,
  random: () => number
): CountsOfHiddenRoles {
  const countOfPlaces = countOfPlayers - MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD;
  const chosen = hiddenRolesThatFitTheTable(options, countOfPlayers);
  const countOfPlacesTaken = Math.max(chosen.countOfPlayersWithoutWord, 0);
  const maximumOfWrongWords = Math.min(MAXIMUM_COUNT_OF_HIDDEN_ROLE, countOfPlaces - countOfPlacesTaken);
  const countOfWrongWords = countOfRole(chosen.countOfWrongWords, 0, maximumOfWrongWords, random);
  const maximumWithoutWord = Math.min(MAXIMUM_COUNT_OF_HIDDEN_ROLE, countOfPlaces - countOfWrongWords);
  const countOfPlayersWithoutWord = countOfRole(chosen.countOfPlayersWithoutWord, 0, maximumWithoutWord, random);
  return { countOfWrongWords, countOfPlayersWithoutWord };
}
