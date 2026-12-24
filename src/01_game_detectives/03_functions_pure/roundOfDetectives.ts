import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { countsOfHiddenRoles } from '@/00_shared/03_functions_pure/countsOfHiddenRoles.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import {
  orderFromPlayerWithWord,
  orderFromRandomPlayer,
  turnsOfPlayers,
} from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';
import { WORDS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/wordsOfDetectives.ts';
import { rolesInPlayOfDetectives } from '@/01_game_detectives/03_functions_pure/rolesInPlayOfDetectives.ts';

export function roundOfDetectives(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_DETECTIVES[language];
  const { countOfWrongWords, countOfPlayersWithoutWord } = countsOfHiddenRoles(options, countOfPlayers, random);
  const countOfWords = countOfWrongWords === 0 ? 1 : 2;
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(
    WORDS_OF_DETECTIVES[language],
    nameOfWord,
    namesSeen,
    countOfWords,
    random
  );
  const cardOfPlayer: RoleCard = {
    theme: null,
    role: texts.roles.player.name,
    trueRole: texts.roles.player.name,
    secretWord: picks[0],
    mission: texts.missionOfPlayer,
  };
  const cardOfWrongWord: RoleCard = { ...cardOfPlayer, trueRole: texts.roles.wrongWord.name, secretWord: picks[1] };
  const cardWithoutWord: RoleCard = {
    theme: null,
    role: texts.roles.withoutWord.name,
    trueRole: texts.roles.withoutWord.name,
    secretWord: null,
    mission: texts.missionWithoutWord,
  };

  const cards: RoleCard[] = [];
  while (cards.length < countOfWrongWords) {
    cards.push(cardOfWrongWord);
  }
  while (cards.length < countOfWrongWords + countOfPlayersWithoutWord) {
    cards.push(cardWithoutWord);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfPlayer);
  }

  const cardsOfPlayers = shuffle(cards, random);
  const orderOfPlayers = orderFromPlayerWithWord(orderFromRandomPlayer(countOfPlayers, random), cardsOfPlayers);
  return {
    cards: cardsOfPlayers,
    taskOfTurn: texts.taskOfTurn,
    taskOfVote: texts.taskOfVote,
    rolesInPlay: rolesInPlayOfDetectives(language, options, countOfPlayers),
    orderOfPlayers,
    turns: turnsOfPlayers(orderOfPlayers, options.countOfLaps),
    namesSeenAfter,
  };
}
