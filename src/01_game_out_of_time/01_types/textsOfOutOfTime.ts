import type { StepOfGame, TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export type NameOfStepOfOutOfTime =
  'makeTeams' | 'guessWord' | 'goToNextWord' | 'checkWords' | 'talk' | 'sayOneWord' | 'mime' | 'makeNoises';

export interface TextsOfOutOfTime extends TextsOfGame {
  steps: Record<NameOfStepOfOutOfTime, StepOfGame>;
  namesOfTeams: string[];
  titleOfTeams: string;
  buttonToShuffleTeams: string;
  buttonToKeepTeams: string;
  labelOfRound: string;
  labelOfScores: string;
  buttonToStartRound: string;
  labelOfTeamInTurn: string;
  buttonToStartTurn: string;
  titleOfTime: string;
  labelOfTime: string;
  labelOfWordToGuess: string;
  labelOfWordsLeft: string;
  buttonToPassWord: string;
  buttonWhenFound: string;
  titleWhenTimeIsOver: string;
  titleWhenPileIsEmpty: string;
  labelOfPointsOfTurn: string;
  labelOfWordFound: string;
  labelOfWordNotFound: string;
  buttonToValidate: string;
}
