import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';
import { maximumOfInsiders } from '@/01_game_insider/03_functions_pure/maximumOfInsiders.ts';

export function rolesInPlayOfInsider(
  language: Language,
  options: ValuesOfOptions,
  countOfPlayers: number
): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_INSIDER[language];
  const countOfInsiders = Math.min(options.countOfInsiders, maximumOfInsiders(countOfPlayers));
  const labels = labelsOfOptionsChosen(OPTIONS_OF_INSIDER, textsOfOptions, { ...options, countOfInsiders });
  const roles: RoleInPlay[] = [{ texts: texts.master, count: '1' }];
  if (countOfInsiders !== 0) roles.push({ texts: texts.insider, count: labels.countOfInsiders });
  roles.push({ texts: texts.player, count: null });
  return roles;
}
