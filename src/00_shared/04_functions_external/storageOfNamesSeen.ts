import { PREFIX_OF_KEY_OF_SEEN } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { Language } from '@/00_shared/01_types/language.ts';

function isListOfTexts(value: unknown): value is string[] {
  if (!Array.isArray(value)) return false;
  for (const item of value) {
    if (typeof item !== 'string') return false;
  }
  return true;
}

function keyOfNamesSeen(idOfGame: string, language: Language): string {
  return PREFIX_OF_KEY_OF_SEEN + idOfGame + '/' + language;
}

export function readSavedNamesSeen(idOfGame: string, language: Language): string[] {
  try {
    const savedText = localStorage.getItem(keyOfNamesSeen(idOfGame, language));
    if (savedText === null) return [];
    const savedValue: unknown = JSON.parse(savedText);
    return isListOfTexts(savedValue) ? savedValue : [];
  } catch {
    return [];
  }
}

export function writeSavedNamesSeen(idOfGame: string, language: Language, names: string[]): void {
  try {
    localStorage.setItem(keyOfNamesSeen(idOfGame, language), JSON.stringify(names));
  } catch {
    return;
  }
}
