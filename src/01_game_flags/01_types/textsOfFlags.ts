import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfFlags extends TextsOfGame {
  labelOfFlag: string;
  labelOfWorth: string;
  labelOfNextLetter: string;
  labelOfWho: string;
  labelOfCorrection: string;
  labelOfAnswer: string;
  labelOfSolver: string;
  labelOfNobody: string;
  buttonToShowLetter: string;
  buttonToShowAnswer: string;
  buttonToNextFlag: string;
  buttonToSeeResults: string;
}
