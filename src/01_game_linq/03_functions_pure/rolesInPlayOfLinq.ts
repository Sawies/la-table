import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { IdOfRoleOfLinq } from '@/01_game_linq/01_types/textsOfLinq.ts';

export function rolesInPlayOfLinq(options: ValuesOfOptions): IdOfRoleOfLinq[] {
  if (options.areRolesSecret === 1) return ['partner', 'wrongWord'];
  if (options.hasFooledSpy === 1) return ['partner', 'withoutWord', 'wrongWord'];
  return ['partner', 'withoutWord'];
}
