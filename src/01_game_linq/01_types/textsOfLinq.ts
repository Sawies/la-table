import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfLinq = 'partner' | 'withoutWord';

export interface TextsOfLinq extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfLinq, TextsOfRole>;
  missionOfPartner: string;
  missionWithoutWord: string;
}
