import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfFakeArtist } from '@/01_game_fake_artist/01_types/textsOfFakeArtist.ts';
import english from '@/01_game_fake_artist/02_constants/texts/english.json';
import french from '@/01_game_fake_artist/02_constants/texts/french.json';

export const TEXTS_OF_FAKE_ARTIST: Record<Language, TextsOfFakeArtist> = { english, french };
