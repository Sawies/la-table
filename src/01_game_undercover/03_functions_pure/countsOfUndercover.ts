import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import {
  MAXIMUM_COUNT_OF_PLAYERS_WITHOUT_WORD,
  MAXIMUM_COUNT_OF_WRONG_WORDS,
  MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD,
  MINIMUM_COUNT_OF_PLAYERS_WITHOUT_WORD,
  MINIMUM_COUNT_OF_WRONG_WORDS,
} from '@/01_game_undercover/02_constants/rulesOfUndercover.ts';

export interface CountsOfUndercover {
  countOfWrongWords: number;
  countOfPlayersWithoutWord: number;
}

export function optionsThatFitTheTable(options: ValuesOfOptions, countOfPlayers: number): CountsOfUndercover {
  const countOfPlaces = countOfPlayers - MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD;
  const countOfWrongWords = Math.min(options.countOfWrongWords, countOfPlaces);
  const countOfPlacesTaken = Math.max(countOfWrongWords, MINIMUM_COUNT_OF_WRONG_WORDS);
  const countOfPlayersWithoutWord = Math.min(options.countOfPlayersWithoutWord, countOfPlaces - countOfPlacesTaken);
  return { countOfWrongWords, countOfPlayersWithoutWord };
}

export function countsOfUndercover(
  options: ValuesOfOptions,
  countOfPlayers: number,
  random: () => number
): CountsOfUndercover {
  const countOfPlaces = countOfPlayers - MINIMUM_COUNT_OF_PLAYERS_WITH_THE_WORD;
  const chosen = optionsThatFitTheTable(options, countOfPlayers);
  const countOfPlacesTaken = Math.max(chosen.countOfPlayersWithoutWord, MINIMUM_COUNT_OF_PLAYERS_WITHOUT_WORD);
  const countOfWrongWords = countOfRole(
    chosen.countOfWrongWords,
    MINIMUM_COUNT_OF_WRONG_WORDS,
    Math.min(MAXIMUM_COUNT_OF_WRONG_WORDS, countOfPlaces - countOfPlacesTaken),
    random
  );
  const countOfPlayersWithoutWord = countOfRole(
    chosen.countOfPlayersWithoutWord,
    MINIMUM_COUNT_OF_PLAYERS_WITHOUT_WORD,
    Math.min(MAXIMUM_COUNT_OF_PLAYERS_WITHOUT_WORD, countOfPlaces - countOfWrongWords),
    random
  );
  return { countOfWrongWords, countOfPlayersWithoutWord };
}
