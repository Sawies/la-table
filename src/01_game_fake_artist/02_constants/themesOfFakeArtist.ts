import type { Language } from '@/00_shared/01_types/language.ts';
import type { ThemeOfFakeArtist } from '@/01_game_fake_artist/01_types/themeOfFakeArtist.ts';
import english from '@/01_game_fake_artist/02_constants/themes/english.json';
import french from '@/01_game_fake_artist/02_constants/themes/french.json';

export const THEMES_OF_FAKE_ARTIST: Record<Language, ThemeOfFakeArtist[]> = { english, french };
