import type { Language } from '@/00_shared/01_types/language.ts';
import type { TextsOfTable } from '@/00_shared/01_types/textsOfTable.ts';
import english from '@/00_shared/02_constants/texts/english.json';
import french from '@/00_shared/02_constants/texts/french.json';

export const TEXTS_OF_TABLE: Record<Language, TextsOfTable> = { english, french };
