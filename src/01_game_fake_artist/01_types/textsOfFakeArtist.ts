import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfFakeArtist = 'player' | 'wrongWord' | 'withoutWord';

export interface TextsOfFakeArtist extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfFakeArtist, TextsOfRole>;
  missionOfPlayer: string;
  missionWithoutWord: string;
  taskOfTurnWithoutTheme: string;
  labelOfSheet: string;
  labelOfPalette: string;
  titleToFinish: string;
  buttonToFinish: string;
  buttonToKeepDrawing: string;
}
