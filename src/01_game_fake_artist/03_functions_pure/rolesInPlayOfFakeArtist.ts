import type { Language } from '@/00_shared/01_types/language.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import type { RoleInPlay } from '@/00_shared/01_types/roleInPlay.ts';
import { labelsOfOptionsChosen } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';

export function rolesInPlayOfFakeArtist(language: Language, options: ValuesOfOptions): RoleInPlay[] {
  const { roles: texts, options: textsOfOptions } = TEXTS_OF_FAKE_ARTIST[language];
  const labels = labelsOfOptionsChosen(OPTIONS_OF_FAKE_ARTIST, textsOfOptions, options);
  const roles: RoleInPlay[] = [];
  if (options.countOfImpostors !== 0) roles.push({ texts: texts.impostor, count: labels.countOfImpostors });
  if (options.hasUndercover === 1) roles.push({ texts: texts.wrongWord, count: '1' });
  roles.push({ texts: texts.player, count: null });
  return roles;
}
