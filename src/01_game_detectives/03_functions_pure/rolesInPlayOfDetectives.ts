import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/optionsOfDetectives.ts';
import { TEXTS_OF_DETECTIVES } from '@/01_game_detectives/02_constants/textsOfDetectives.ts';

export function rolesInPlayOfDetectives(language: Language, options: ValuesOfOptions): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_DETECTIVES[language];
  const labels = labelsOfOptionsChosen(OPTIONS_OF_DETECTIVES, textsOfOptions, options);
  return [
    { texts: texts.impostor, count: labels.countOfImpostors },
    { texts: texts.player, count: null },
  ];
}
