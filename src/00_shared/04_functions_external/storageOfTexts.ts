export function readSavedText(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeSavedText(key: string, text: string): void {
  try {
    localStorage.setItem(key, text);
  } catch {
    return;
  }
}

export function readSavedValue(key: string): unknown {
  const savedText = readSavedText(key);
  if (savedText === null) return null;
  try {
    return JSON.parse(savedText);
  } catch {
    return null;
  }
}

export function writeSavedValue(key: string, value: unknown): void {
  writeSavedText(key, JSON.stringify(value));
}

function isListOfTexts(value: unknown): value is string[] {
  if (!Array.isArray(value)) return false;
  for (const item of value) {
    if (typeof item !== 'string') return false;
  }
  return true;
}

export function readSavedTexts(key: string): string[] | null {
  const savedValue = readSavedValue(key);
  return isListOfTexts(savedValue) ? savedValue : null;
}
