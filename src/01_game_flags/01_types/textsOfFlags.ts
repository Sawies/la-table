import type { StepOfGame, TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export type NameOfStepOfFlags = 'putPhoneDown' | 'sayCountry' | 'tapName' | 'showLetter' | 'showAnswer';

export interface TextsOfFlags extends TextsOfGame {
  steps: Record<NameOfStepOfFlags, StepOfGame>;
  labelOfFlag: string;
  labelOfWorth: string;
  labelOfNextLetter: string;
  labelOfAnswer: string;
  labelOfSolvers: string;
  labelOfNobody: string;
  buttonToShowLetter: string;
  buttonToShowAnswer: string;
  buttonToNextFlag: string;
  buttonToSeeResults: string;
}
