import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { orderFromRandomPlayer, turnsOfPlayers } from '@/00_shared/03_functions_pure/turnsOfPlayers.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import {
  MAXIMUM_COUNT_OF_IMPOSTORS,
  MINIMUM_COUNT_OF_IMPOSTORS,
} from '@/01_game_fake_artist/02_constants/rulesOfFakeArtist.ts';
import type { ThemeOfFakeArtist } from '@/01_game_fake_artist/01_types/themeOfFakeArtist.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { THEMES_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/themesOfFakeArtist.ts';

function nameOfTheme(entry: ThemeOfFakeArtist): string {
  return entry.theme + '/' + entry.word;
}

export function roundOfFakeArtist(
  countOfPlayers: number,
  language: Language,
  options: ValuesOfOptions,
  namesSeen: string[],
  random: () => number
): Round {
  const texts = TEXTS_OF_FAKE_ARTIST[language];
  const { picks, namesSeen: namesSeenAfter } = pickUnseen(
    THEMES_OF_FAKE_ARTIST[language],
    nameOfTheme,
    namesSeen,
    1,
    random
  );
  const { theme, word, wrongWord } = picks[0];
  const cardOfImpostor: RoleCard = {
    theme,
    role: texts.roles.impostor.name,
    trueRole: texts.roles.impostor.name,
    secretWord: null,
    mission: texts.missionOfImpostor,
  };
  const cardOfPlayer: RoleCard = {
    theme,
    role: texts.roles.player.name,
    trueRole: texts.roles.player.name,
    secretWord: word,
    mission: texts.missionOfPlayer,
  };
  const cardOfWrongWord: RoleCard = { ...cardOfPlayer, trueRole: texts.roles.wrongWord.name, secretWord: wrongWord };

  const countOfWrongWords = options.hasUndercover;
  const maximumOfImpostors = Math.min(MAXIMUM_COUNT_OF_IMPOSTORS, countOfPlayers - countOfWrongWords - 1);
  const countOfImpostors = countOfRole(
    options.countOfImpostors,
    MINIMUM_COUNT_OF_IMPOSTORS,
    maximumOfImpostors,
    random
  );
  const cards: RoleCard[] = [];
  while (cards.length < countOfImpostors) {
    cards.push(cardOfImpostor);
  }
  if (countOfWrongWords === 1) cards.push(cardOfWrongWord);
  while (cards.length < countOfPlayers) {
    cards.push(cardOfPlayer);
  }

  const labelsOfOptions = labelsOfOptionsChosen(OPTIONS_OF_FAKE_ARTIST, texts.options, options);
  const orderOfPlayers = orderFromRandomPlayer(countOfPlayers, random);
  return {
    cards: shuffle(cards, random),
    taskOfTurn: fillTemplate(texts.taskOfTurn, { theme }),
    taskOfVote: texts.taskOfVote,
    reminderOfRoles: fillTemplate(texts.reminderOfRoles, labelsOfOptions),
    orderOfPlayers,
    turns: turnsOfPlayers(orderOfPlayers, options.countOfLaps),
    secondsOfTurn: options.secondsOfDrawingPerPlayer,
    hasZoneOfGame: options.isDrawnOnPhone === 1,
    phases: [],
    namesSeenAfter,
  };
}
