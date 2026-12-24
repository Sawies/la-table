import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { hiddenRolesThatFitTheTable } from '@/00_shared/03_functions_pure/countsOfHiddenRoles.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/optionsOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';

export function rolesInPlayOfDetectives(
  language: Language,
  options: ValuesOfOptions,
  countOfPlayers: number
): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_DETECTIVES[language];
  const counts = hiddenRolesThatFitTheTable(options, countOfPlayers);
  const labels = labelsOfOptionsChosen(OPTIONS_OF_DETECTIVES, textsOfOptions, { ...options, ...counts });
  const roles: RoleInPlay[] = [];
  if (counts.countOfWrongWords !== 0) roles.push({ texts: texts.wrongWord, count: labels.countOfWrongWords });
  if (counts.countOfPlayersWithoutWord !== 0) {
    roles.push({ texts: texts.withoutWord, count: labels.countOfPlayersWithoutWord });
  }
  roles.push({ texts: texts.player, count: null });
  return roles;
}
