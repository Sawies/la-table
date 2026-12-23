import type { TextsOfGame } from '@/00_shared/01_types/textsOfGame.ts';

export interface TextsOfFakeArtist extends TextsOfGame {
  roleOfFake: string;
  roleOfUndercover: string;
  roleOfArtist: string;
  missionOfFake: string;
  missionOfUndercover: string;
  missionOfArtist: string;
  summary: string;
  hintOfDrawing: string;
  labelOfSheet: string;
  buttonToEraseStroke: string;
}
