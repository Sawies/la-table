import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_WINK } from '@/01_game_wink/02_constants/optionsOfWink.ts';
import { TEXTS_OF_WINK } from '@/01_game_wink/02_constants/textsOfWink.ts';
import { maximumOfSandmen } from '@/01_game_wink/03_functions_pure/maximumOfSandmen.ts';

export function rolesInPlayOfWink(language: Language, options: ValuesOfOptions, countOfPlayers: number): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_WINK[language];
  const countOfSandmen = Math.min(options.countOfSandmen, maximumOfSandmen(countOfPlayers));
  const labels = labelsOfOptionsChosen(OPTIONS_OF_WINK, textsOfOptions, { ...options, countOfSandmen });
  return [
    { texts: texts.sandman, count: labels.countOfSandmen },
    { texts: texts.player, count: null },
  ];
}
