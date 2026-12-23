import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfFakeArtist = 'player' | 'impostor' | 'wrongWord';

export interface TextsOfFakeArtist extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfFakeArtist, TextsOfRole>;
  missionOfImpostor: string;
  missionOfPlayer: string;
  lineOfTheme: string;
  lineOfThemeAndStrokes: string;
  labelOfSheet: string;
  labelOfColor: string;
  labelOfPalette: string;
  buttonToUndoStroke: string;
  buttonToEraseTurn: string;
}
