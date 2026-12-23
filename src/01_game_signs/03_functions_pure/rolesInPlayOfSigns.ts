import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_SIGNS } from '@/01_game_signs/02_constants/optionsOfSigns.ts';
import { WITH_DECOYS } from '@/01_game_signs/02_constants/rulesOfSigns.ts';
import { TEXTS_OF_SIGNS } from '@/01_game_signs/02_constants/textsOfSigns.ts';
import { maximumOfDuos } from '@/01_game_signs/03_functions_pure/maximumOfDuos.ts';

export function rolesInPlayOfSigns(language: Language, options: ValuesOfOptions, countOfPlayers: number): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_SIGNS[language];
  const isAtRandom = options.countOfDuos === COUNT_AT_RANDOM;
  const countOfDuos = isAtRandom ? COUNT_AT_RANDOM : Math.min(options.countOfDuos, maximumOfDuos(countOfPlayers));
  const labels = labelsOfOptionsChosen(OPTIONS_OF_SIGNS, textsOfOptions, { ...options, countOfDuos });
  const roles: RoleInPlay[] = [{ texts: texts.partner, count: labels.countOfDuos }];
  if (!isAtRandom && countOfDuos * 2 >= countOfPlayers) return roles;
  const others = options.gesturesOfOthers === WITH_DECOYS ? texts.decoy : texts.withoutGesture;
  return [...roles, { texts: others, count: null }];
}
