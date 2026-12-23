import type { Language } from '@/00_shared/01_types/language.ts';
import type { KindOfPiece } from '@/01_game_rumor/01_types/kindOfPiece.ts';
import english from '@/01_game_rumor/02_constants/pieces/english.json';
import french from '@/01_game_rumor/02_constants/pieces/french.json';

export const PIECES_OF_RUMOR: Record<Language, Record<KindOfPiece, string[]>> = { english, french };
