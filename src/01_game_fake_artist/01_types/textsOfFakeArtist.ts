import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfFakeArtist extends TextsOfGame {
  roleOfImpostor: string;
  roleOfUndercover: string;
  roleOfArtist: string;
  missionOfImpostor: string;
  missionOfArtist: string;
  summary: string;
  hintOfDrawing: string;
  labelOfSheet: string;
  buttonToEraseStroke: string;
}
