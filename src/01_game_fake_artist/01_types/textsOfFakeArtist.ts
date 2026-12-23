import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfFakeArtist = 'player' | 'impostor' | 'wrongWord';

export interface TextsOfFakeArtist extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfFakeArtist, TextsOfRole>;
  missionOfImpostor: string;
  missionOfPlayer: string;
  labelOfSheet: string;
  labelOfPalette: string;
  titleToFinish: string;
  buttonToFinish: string;
  buttonToKeepDrawing: string;
}
