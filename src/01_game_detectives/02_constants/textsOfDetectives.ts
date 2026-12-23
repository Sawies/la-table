import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfDetectives } from '@/01_game_detectives/01_types/textsOfDetectives.ts';
import english from '@/01_game_detectives/02_constants/texts/english.json';
import french from '@/01_game_detectives/02_constants/texts/french.json';

export const TEXTS_OF_DETECTIVES: Record<Language, TextsOfDetectives> = { english, french };
