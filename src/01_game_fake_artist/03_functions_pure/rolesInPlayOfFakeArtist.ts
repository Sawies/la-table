import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { IdOfRoleOfFakeArtist } from '@/01_game_fake_artist/01_types/textsOfFakeArtist.ts';

export function rolesInPlayOfFakeArtist(options: ValuesOfOptions): IdOfRoleOfFakeArtist[] {
  const roles: IdOfRoleOfFakeArtist[] = ['player'];
  if (options.countOfImpostors !== 0) roles.push('impostor');
  if (options.hasUndercover === 1) roles.push('wrongWord');
  return roles;
}
