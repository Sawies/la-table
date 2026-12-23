import type { TextsOfGameOfRoles, TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export type IdOfRoleOfLinq = 'partner' | 'withoutWord' | 'wrongWord';

export interface TextsOfLinq extends TextsOfGameOfRoles {
  roles: Record<IdOfRoleOfLinq, TextsOfRole>;
  nameOfSecretRole: string;
  missionOfPartner: string;
  missionWithoutWord: string;
  missionOfSecretRole: string;
  reminderOfSecretRoles: string;
}
