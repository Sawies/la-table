import type { TextsOfRole } from '@/00_shared/01_types/textsOfGame.ts';

export interface RoleInPlay {
  texts: TextsOfRole;
  count: string | null;
}
