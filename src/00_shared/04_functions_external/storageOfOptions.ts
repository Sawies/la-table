import { KEY_OF_SAVED_OPTIONS } from '@/00_shared/00_meta/keysOfStorage.ts';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { readSavedValue, writeSavedValue } from '@/00_shared/04_functions_external/storageOfTexts.ts';

function isValuesOfOptions(value: unknown): value is ValuesOfOptions {
  if (typeof value !== 'object' || value === null) return false;
  for (const savedValue of Object.values(value)) {
    if (typeof savedValue !== 'number') return false;
  }
  return true;
}

export function readSavedOptions(): Record<string, ValuesOfOptions> | null {
  const saved = readSavedValue(KEY_OF_SAVED_OPTIONS);
  if (typeof saved !== 'object' || saved === null) return null;
  const optionsOfGames: Record<string, ValuesOfOptions> = {};
  for (const [idOfGame, values] of Object.entries(saved)) {
    if (isValuesOfOptions(values)) optionsOfGames[idOfGame] = values;
  }
  return optionsOfGames;
}

export function writeSavedOptions(optionsOfGames: Record<string, ValuesOfOptions>): void {
  writeSavedValue(KEY_OF_SAVED_OPTIONS, optionsOfGames);
}
