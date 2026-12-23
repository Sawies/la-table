import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfFlags extends TextsOfGame {
  labelOfFlag: string;
  labelOfWorth: string;
  labelOfNextLetter: string;
  labelOfWho: string;
  labelOfCorrection: string;
  labelOfPoints: string;
  labelOfAnswer: string;
  labelOfSolver: string;
  labelOfNobody: string;
  titleOfResults: string;
  labelOfWinner: string;
  labelOfDraw: string;
  buttonToShowLetter: string;
  buttonToShowAnswer: string;
  buttonToNextFlag: string;
  buttonToSeeResults: string;
  buttonToLeave: string;
}
