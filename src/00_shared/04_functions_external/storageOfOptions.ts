import { KEY_OF_SAVED_OPTIONS } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';

function isValuesOfOptions(value: unknown): value is ValuesOfOptions {
  if (typeof value !== 'object' || value === null) return false;
  for (const savedValue of Object.values(value)) {
    if (typeof savedValue !== 'number') return false;
  }
  return true;
}

export function readSavedOptions(): Record<string, ValuesOfOptions> | null {
  try {
    const savedText = localStorage.getItem(KEY_OF_SAVED_OPTIONS);
    if (savedText === null) return null;
    const saved: unknown = JSON.parse(savedText);
    if (typeof saved !== 'object' || saved === null) return null;
    const optionsOfGames: Record<string, ValuesOfOptions> = {};
    for (const [idOfGame, values] of Object.entries(saved)) {
      if (isValuesOfOptions(values)) optionsOfGames[idOfGame] = values;
    }
    return optionsOfGames;
  } catch {
    return null;
  }
}

export function writeSavedOptions(optionsOfGames: Record<string, ValuesOfOptions>): void {
  try {
    localStorage.setItem(KEY_OF_SAVED_OPTIONS, JSON.stringify(optionsOfGames));
  } catch {
    return;
  }
}
