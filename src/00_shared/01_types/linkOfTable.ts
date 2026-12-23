import type { Language } from '@/00_shared/01_types/language.ts';

export interface TextsOfLink {
  name: string;
  description: string;
}

export interface LinkOfTable {
  emoji: string;
  addresses: Record<Language, string>;
  texts: Record<Language, TextsOfLink>;
}
