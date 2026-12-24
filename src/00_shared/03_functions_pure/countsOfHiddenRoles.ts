import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import {
  COUNTS_OF_HIDDEN_ROLE,
  MAXIMUM_COUNT_OF_HIDDEN_ROLE,
  MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD,
} from '@/00_shared/02_constants/hiddenRoles.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { valueThatFits } from '@/00_shared/03_functions_pure/optionsOfGame.ts';

export interface CountsOfHiddenRoles {
  countOfWrongWords: number;
  countOfPlayersWithoutWord: number;
}

export function maximumsOfHiddenRoles(countOfPlayers: number, options: ValuesOfOptions): ValuesOfOptions {
  const countOfPlaces = countOfPlayers - MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD;
  const countOfPlacesFree = Math.max(countOfPlaces - Math.max(options.countOfPlayersWithoutWord, 0), 0);
  const maximumOfWrongWords = options.countOfWrongWords === COUNT_AT_RANDOM ? countOfPlacesFree : countOfPlaces;
  const countOfWrongWords = Math.min(options.countOfWrongWords, maximumOfWrongWords);
  return {
    countOfWrongWords: maximumOfWrongWords,
    countOfPlayersWithoutWord: countOfPlaces - Math.max(countOfWrongWords, 0),
  };
}

export function hiddenRolesThatFitTheTable(options: ValuesOfOptions, countOfPlayers: number): CountsOfHiddenRoles {
  const maximums = maximumsOfHiddenRoles(countOfPlayers, options);
  return {
    countOfWrongWords: valueThatFits(COUNTS_OF_HIDDEN_ROLE, options.countOfWrongWords, maximums.countOfWrongWords),
    countOfPlayersWithoutWord: valueThatFits(
      COUNTS_OF_HIDDEN_ROLE,
      options.countOfPlayersWithoutWord,
      maximums.countOfPlayersWithoutWord
    ),
  };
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
