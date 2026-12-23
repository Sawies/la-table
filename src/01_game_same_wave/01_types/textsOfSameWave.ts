import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfSameWave extends TextsOfGame {
  labelOfTurn: string;
  hintOfPass: string;
  buttonToSeeTarget: string;
  titleOfTarget: string;
  subtitleOfTarget: string;
  lineOfClue: string;
  buttonToChangeScale: string;
  buttonToHideTarget: string;
  titleOfGuess: string;
  subtitleOfGuess: string;
  lineOfGuess: string;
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
