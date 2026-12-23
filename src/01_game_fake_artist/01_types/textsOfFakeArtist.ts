import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfFakeArtist extends TextsOfGame {
  roleOfImpostor: string;
  roleOfUndercover: string;
  roleOfArtist: string;
  missionOfImpostor: string;
  missionOfArtist: string;
  summary: string;
  lineOfTheme: string;
  lineOfThemeAndStrokes: string;
  labelOfSheet: string;
  labelOfColor: string;
  labelOfPalette: string;
  buttonToUndoStroke: string;
  buttonToEraseTurn: string;
}
