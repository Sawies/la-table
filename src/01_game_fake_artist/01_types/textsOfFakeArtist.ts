import type { StepOfGame, TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfFakeArtist = 'player' | 'wrongWord' | 'withoutWord';

export type NameOfStepOfFakeArtist =
  | 'lookAtCard'
  | 'beTheImpostor'
  | 'readTheme'
  | 'putPhoneDown'
  | 'drawPiece'
  | 'drawWithoutWord'
  | 'drawNotTooWell'
  | 'finishDrawing'
  | 'vote'
  | 'seeTruth';

export interface TextsOfFakeArtist extends TextsOfGameOfRoles {
  steps: Record<NameOfStepOfFakeArtist, StepOfGame>;
  roles: Record<IdOfRoleOfFakeArtist, TextsOfRole>;
  missionOfPlayer: string;
  missionWithoutWord: string;
  labelOfSheet: string;
  labelOfPalette: string;
  titleToFinish: string;
  buttonToFinish: string;
  buttonToKeepDrawing: string;
}
