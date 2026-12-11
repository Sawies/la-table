import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfFakeArtist extends TextsOfGame {
  roleOfFake: string;
  roleOfUndercover: string;
  roleOfArtist: string;
  sentenceOfFake: string;
  sentenceOfUndercover: string;
  sentenceOfArtist: string;
  summary: string;
  summaryWithoutUndercover: string;
  nameOfPhaseOfDrawing: string;
  nameOfPhaseOfDebate: string;
}
