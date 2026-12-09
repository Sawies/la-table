import { KEY_OF_SAVED_NAMES_OF_PLAYERS } from '@/00_shared/00_meta/keysOfStorage.ts';

function isListOfTexts(value: unknown): value is string[] {
  if (!Array.isArray(value)) return false;
  for (const item of value) {
    if (typeof item !== 'string') return false;
  }
  return true;
}

export function readSavedNamesOfPlayers(): string[] | null {
  try {
    const savedText = localStorage.getItem(KEY_OF_SAVED_NAMES_OF_PLAYERS);
    if (savedText === null) return null;
    const savedValue: unknown = JSON.parse(savedText);
    return isListOfTexts(savedValue) ? savedValue : null;
  } catch {
    return null;
  }
}

export function writeSavedNamesOfPlayers(names: string[]): void {
  try {
    localStorage.setItem(KEY_OF_SAVED_NAMES_OF_PLAYERS, JSON.stringify(names));
  } catch {
    return;
  }
}
