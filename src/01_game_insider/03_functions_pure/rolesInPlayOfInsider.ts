import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { IdOfRoleOfInsider } from '@/01_game_insider/01_types/textsOfInsider.ts';

export function rolesInPlayOfInsider(options: ValuesOfOptions): IdOfRoleOfInsider[] {
  const roles: IdOfRoleOfInsider[] = ['master'];
  if (options.countOfInsiders !== 0) roles.push('insider');
  roles.push('player');
  if (options.hasWitness === 1) roles.push('witness');
  return roles;
}
