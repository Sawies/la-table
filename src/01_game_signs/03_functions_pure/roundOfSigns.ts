import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { orderFromRandomPlayer } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import type { IdOfRoleOfSigns, TextsOfSigns } from '@/01_game_signs/01_types/textsOfSigns.ts';
import { GESTURES_OF_SIGNS } from '@/01_game_signs/02_constants/gesturesOfSigns.ts';
import { MINIMUM_COUNT_OF_DUOS, WITH_DECOYS } from '@/01_game_signs/02_constants/rulesOfSigns.ts';
import { TEXTS_OF_SIGNS } from '@/01_game_signs/02_constants/textsOfSigns.ts';
import { maximumOfDuos } from '@/01_game_signs/03_functions_pure/maximumOfDuos.ts';
import { rolesInPlayOfSigns } from '@/01_game_signs/03_functions_pure/rolesInPlayOfSigns.ts';

function cardOfRole(role: IdOfRoleOfSigns, mission: string, gesture: string | null, texts: TextsOfSigns): RoleCard {
  const { name } = texts.roles[role];
  return {
    theme: null,
    role: name,
    trueRole: name,
    labelOfWord: texts.labelOfGesture,
    labelOfNoWord: texts.withoutGesture,
    secretWord: gesture,
    mission,
  };
}

export function roundOfSigns(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_SIGNS[language];
  const countOfDuos = countOfRole(options.countOfDuos, MINIMUM_COUNT_OF_DUOS, maximumOfDuos(countOfPlayers), random);
  const hasDecoys = options.gesturesOfOthers === WITH_DECOYS;
  const countOfOthers = countOfPlayers - countOfDuos * 2;
  const countOfGestures = hasDecoys ? countOfDuos + countOfOthers : countOfDuos;
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(
    GESTURES_OF_SIGNS[language],
    nameOfWord,
    namesSeen,
    countOfGestures,
    random
  );

  const cards: RoleCard[] = [];
  for (const gesture of picks.slice(0, countOfDuos)) {
    const cardOfPartner = cardOfRole('partner', texts.missionOfPartner, gesture, texts);
    cards.push(cardOfPartner, cardOfPartner);
  }
  for (const gesture of picks.slice(countOfDuos)) {
    cards.push(cardOfRole('decoy', texts.missionOfDecoy, gesture, texts));
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfRole('withoutGesture', texts.missionWithoutGesture, null, texts));
  }

  return {
    cards: shuffle(cards, random),
    taskOfTurn: texts.taskOfTurn,
    taskOfVote: texts.taskOfVote,
    rolesInPlay: rolesInPlayOfSigns(language, options, countOfPlayers),
    orderOfPlayers: orderFromRandomPlayer(countOfPlayers, random),
    turns: [],
    secondsOfTurn: WITHOUT_TIME,
    hasZoneOfGame: false,
    phases: [],
    namesSeenAfter,
  };
}
