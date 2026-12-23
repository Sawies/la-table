import { KEY_OF_SAVED_NAMES_OF_PLAYERS, KEY_OF_SAVED_REGULARS } from '@/00_shared/00_meta/keysOfStorage.ts';
import { readSavedTexts, writeSavedTexts } from '@/00_shared/04_functions_external/storageOfTexts.ts';

export function readSavedNamesOfPlayers(): string[] | null {
  return readSavedTexts(KEY_OF_SAVED_NAMES_OF_PLAYERS);
}

export function writeSavedNamesOfPlayers(names: string[]): void {
  writeSavedTexts(KEY_OF_SAVED_NAMES_OF_PLAYERS, names);
}

export function readSavedRegulars(): string[] | null {
  return readSavedTexts(KEY_OF_SAVED_REGULARS);
}

export function writeSavedRegulars(names: string[]): void {
  writeSavedTexts(KEY_OF_SAVED_REGULARS, names);
}
