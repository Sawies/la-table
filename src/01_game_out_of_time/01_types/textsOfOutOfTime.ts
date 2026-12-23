import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfRoundOfOutOfTime {
  title: string;
  rule: string;
  reminder: string;
}

export interface TextsOfOutOfTime extends TextsOfGame {
  namesOfTeams: string[];
  rounds: TextsOfRoundOfOutOfTime[];
  titleOfTeams: string;
  subtitleOfTeams: string;
  buttonToShuffleTeams: string;
  buttonToKeepTeams: string;
  labelOfRound: string;
  labelOfRule: string;
  labelOfScores: string;
  buttonToStartRound: string;
  labelOfTeamInTurn: string;
  hintOfPass: string;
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
  labelOfCorrection: string;
  labelOfWordFound: string;
  labelOfWordNotFound: string;
  lineOfSecret: string;
  buttonToValidate: string;
}
