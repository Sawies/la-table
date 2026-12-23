import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import {
  orderFromPlayerWithWord,
  orderFromRandomPlayer,
  turnsOfPlayers,
} from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import {
  MAXIMUM_COUNT_OF_IMPOSTORS,
  MINIMUM_COUNT_OF_IMPOSTORS,
} from '@/01_game_detectives/02_constants/rulesOfDetectives.ts';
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
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(
    WORDS_OF_DETECTIVES[language],
    nameOfWord,
    namesSeen,
    1,
    random
  );
  const cardOfPlayer: RoleCard = {
    theme: null,
    role: texts.roles.player.name,
    trueRole: texts.roles.player.name,
    secretWord: picks[0],
    mission: texts.missionOfPlayer,
  };
  const cardOfImpostor: RoleCard = {
    theme: null,
    role: texts.roles.impostor.name,
    trueRole: texts.roles.impostor.name,
    secretWord: null,
    mission: texts.missionOfImpostor,
  };

  const countOfImpostors = countOfRole(
    options.countOfImpostors,
    MINIMUM_COUNT_OF_IMPOSTORS,
    MAXIMUM_COUNT_OF_IMPOSTORS,
    random
  );
  const cards: RoleCard[] = [];
  while (cards.length < countOfImpostors) {
    cards.push(cardOfImpostor);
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
    rolesInPlay: rolesInPlayOfDetectives(language, options),
    orderOfPlayers,
    turns: turnsOfPlayers(orderOfPlayers, options.countOfLaps),
    secondsOfTurn: WITHOUT_TIME,
    hasZoneOfGame: false,
    phases: [],
    namesSeenAfter,
  };
}
