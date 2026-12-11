import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfFlags extends TextsOfGame {
  labelOfFlag: string;
  labelOfTurn: string;
  labelOfLives: string;
  labelOfPoints: string;
  labelOfAnswer: string;
  labelOfOut: string;
  labelOfSolver: string;
  labelOfNobody: string;
  titleOfResults: string;
  labelOfWinner: string;
  buttonToSkipFlag: string;
  buttonToNextFlag: string;
  buttonToSeeResults: string;
  buttonToLeave: string;
}
