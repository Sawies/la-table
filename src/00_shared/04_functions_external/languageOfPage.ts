import type { Language } from '@/00_shared/01_types/language.ts';
import { DEFAULT_LANGUAGE, LANGUAGES, TAGS_OF_LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { TEXTS_OF_TABLE } from '@/00_shared/02_constants/textsOfTable.ts';

function languageOfTag(tag: string): Language | null {
  for (const language of LANGUAGES) {
    if (tag.toLowerCase().startsWith(TAGS_OF_LANGUAGES[language])) return language;
  }
  return null;
}

export function readLanguageOfBrowser(): Language {
  try {
    for (const tag of navigator.languages) {
      const language = languageOfTag(tag);
      if (language !== null) return language;
    }
    return DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function writeLanguageOfPage(language: Language): void {
  document.documentElement.lang = TAGS_OF_LANGUAGES[language];
  document.title = TEXTS_OF_TABLE[language].nameOfApp;
}
