import type { StepOfGame, TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export type NameOfStepOfSameWave = 'lookAtTarget' | 'giveClue' | 'hideTarget' | 'searchTarget' | 'seeTarget';

export interface TextsOfSameWave extends TextsOfGame {
  steps: Record<NameOfStepOfSameWave, StepOfGame>;
  labelOfTurn: string;
  buttonToSeeTarget: string;
  titleOfTarget: string;
  subtitleOfTarget: string;
  buttonToChangeScale: string;
  buttonToHideTarget: string;
  titleOfGuess: string;
  subtitleOfGuess: string;
  labelOfNeedle: string;
  buttonToReveal: string;
  titlesOfPoints: Record<string, string>;
  labelOfTotal: string;
  labelOfClueGiven: string;
  lineOfDefense: string;
  buttonToNextTurn: string;
  buttonToSeeResults: string;
  verdicts: string[];
  labelOfBestClues: string;
}
