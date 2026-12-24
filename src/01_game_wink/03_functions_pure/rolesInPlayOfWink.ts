import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { labelsOfOptionsChosen, optionsThatFit } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_WINK } from '@/01_game_wink/02_constants/optionsOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';
import { maximumsOfOptionsOfWink } from '@/01_game_wink/03_functions_pure/maximumsOfOptionsOfWink.ts';

export function rolesInPlayOfWink(language: Language, options: ValuesOfOptions, countOfPlayers: number): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_WINK[language];
  const fitting = optionsThatFit(OPTIONS_OF_WINK, options, maximumsOfOptionsOfWink(countOfPlayers));
  const labels = labelsOfOptionsChosen(OPTIONS_OF_WINK, textsOfOptions, fitting);
  return [
    { texts: texts.sandman, count: labels.countOfSandmen },
    { texts: texts.player, count: null },
  ];
}
