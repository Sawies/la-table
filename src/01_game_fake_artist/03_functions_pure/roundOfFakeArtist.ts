import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleCard } from '@/00_shared/01_types/roleCard.ts';
import type { Round } from '@/00_shared/01_types/round.ts';
import { countOfRole } from '@/00_shared/03_functions_pure/countOfRole.ts';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import {
  MAXIMUM_COUNT_OF_FAKES,
  MINIMUM_COUNT_OF_FAKES,
  SECONDS_OF_DEBATE,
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
  const { theme, word, undercover } = picks[0];
  const cardOfFake: RoleCard = { theme, role: texts.roleOfFake, sentence: texts.sentenceOfFake, secretWord: null };
  const cardOfUndercover: RoleCard = {
    theme,
    role: texts.roleOfUndercover,
    sentence: texts.sentenceOfUndercover,
    secretWord: undercover,
  };
  const cardOfArtist: RoleCard = {
    theme,
    role: texts.roleOfArtist,
    sentence: texts.sentenceOfArtist,
    secretWord: word,
  };

  const countOfUndercovers = options.hasUndercover;
  const maximumOfFakes = Math.min(MAXIMUM_COUNT_OF_FAKES, countOfPlayers - countOfUndercovers - 1);
  const countOfFakes = countOfRole(options.countOfFakes, MINIMUM_COUNT_OF_FAKES, maximumOfFakes, random);
  const cards: RoleCard[] = [];
  while (cards.length < countOfFakes) {
    cards.push(cardOfFake);
  }
  if (countOfUndercovers === 1) cards.push(cardOfUndercover);
  while (cards.length < countOfPlayers) {
    cards.push(cardOfArtist);
  }

  const secondsOfDrawing = countOfPlayers * options.secondsOfDrawingPerPlayer;
  const valuesOfDrawing = { count: countOfPlayers, seconds: options.secondsOfDrawingPerPlayer };
  const labelsOfOptions = labelsOfOptionsChosen(OPTIONS_OF_FAKE_ARTIST, texts.options, options);
  return {
    cards: shuffle(cards, random),
    summary: fillTemplate(texts.summary, { ...labelsOfOptions, theme }),
    namesSeenAfter,
    phases: [
      { name: fillTemplate(texts.nameOfPhaseOfDrawing, { ...valuesOfDrawing, turn: 1 }), seconds: secondsOfDrawing },
      { name: fillTemplate(texts.nameOfPhaseOfDrawing, { ...valuesOfDrawing, turn: 2 }), seconds: secondsOfDrawing },
      { name: texts.nameOfPhaseOfDebate, seconds: SECONDS_OF_DEBATE },
    ],
  };
}
