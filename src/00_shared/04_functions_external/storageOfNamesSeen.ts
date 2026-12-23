import { PREFIX_OF_KEY_OF_SEEN } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { Language } from '@/00_shared/01_types/language.ts';
import { readSavedTexts, writeSavedTexts } from '@/00_shared/04_functions_external/storageOfTexts.ts';

function keyOfNamesSeen(idOfList: string, language: Language): string {
  return PREFIX_OF_KEY_OF_SEEN + idOfList + '/' + language;
}

export function readSavedNamesSeen(idOfList: string, language: Language): string[] {
  return readSavedTexts(keyOfNamesSeen(idOfList, language)) ?? [];
}

export function writeSavedNamesSeen(idOfList: string, language: Language, names: string[]): void {
  writeSavedTexts(keyOfNamesSeen(idOfList, language), names);
}
