import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { hiddenRolesThatFitTheTable } from '@/00_shared/03_functions_pure/countsOfHiddenRoles.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/optionsOfUndercover.ts';
import { TEXTS_OF_UNDERCOVER } from '@/01_game_undercover/02_constants/textsOfUndercover.ts';

export function rolesInPlayOfUndercover(
  language: Language,
  options: ValuesOfOptions,
  countOfPlayers: number
): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_UNDERCOVER[language];
  const counts = hiddenRolesThatFitTheTable(options, countOfPlayers);
  const labels = labelsOfOptionsChosen(OPTIONS_OF_UNDERCOVER, textsOfOptions, { ...options, ...counts });
  const roles: RoleInPlay[] = [];
  if (counts.countOfWrongWords !== 0) roles.push({ texts: texts.wrongWord, count: labels.countOfWrongWords });
  if (counts.countOfPlayersWithoutWord !== 0) {
    roles.push({ texts: texts.withoutWord, count: labels.countOfPlayersWithoutWord });
  }
  roles.push({ texts: texts.player, count: null });
  return roles;
}
