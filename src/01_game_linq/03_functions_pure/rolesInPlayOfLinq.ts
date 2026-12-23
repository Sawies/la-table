import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_LINQ } from '@/01_game_linq/02_constants/optionsOfLinq.ts';
import { TEXTS_OF_LINQ } from '@/01_game_linq/02_constants/textsOfLinq.ts';

export function rolesInPlayOfLinq(language: Language, options: ValuesOfOptions): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_LINQ[language];
  const labels = labelsOfOptionsChosen(OPTIONS_OF_LINQ, textsOfOptions, options);
  return [
    { texts: texts.partner, count: labels.countOfSpies },
    { texts: texts.withoutWord, count: null },
  ];
}
