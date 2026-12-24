import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_INSIDER } from '@/01_game_insider/02_constants/optionsOfInsider.ts';
import { EVERY_PLAYER_IS_INSIDER } from '@/01_game_insider/02_constants/rulesOfInsider.ts';
import { TEXTS_OF_INSIDER } from '@/01_game_insider/02_constants/textsOfInsider.ts';

export function countToldToTheTable(countChosen: number): number {
  return countChosen === EVERY_PLAYER_IS_INSIDER ? COUNT_AT_RANDOM : countChosen;
}

export function rolesInPlayOfInsider(language: Language, options: ValuesOfOptions): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_INSIDER[language];
  const countOfInsiders = countToldToTheTable(options.countOfInsiders);
  const labels = labelsOfOptionsChosen(OPTIONS_OF_INSIDER, textsOfOptions, { countOfInsiders });
  const roles: RoleInPlay[] = [{ texts: texts.master, count: '1' }];
  if (countOfInsiders !== 0) roles.push({ texts: texts.insider, count: labels.countOfInsiders });
  roles.push({ texts: texts.player, count: null });
  return roles;
}
