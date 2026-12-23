function isListOfTexts(value: unknown): value is string[] {
  if (!Array.isArray(value)) return false;
  for (const item of value) {
    if (typeof item !== 'string') return false;
  }
  return true;
}

export function readSavedTexts(key: string): string[] | null {
  try {
    const savedText = localStorage.getItem(key);
    if (savedText === null) return null;
    const savedValue: unknown = JSON.parse(savedText);
    return isListOfTexts(savedValue) ? savedValue : null;
  } catch {
    return null;
  }
}

export function writeSavedTexts(key: string, texts: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(texts));
  } catch {
    return;
  }
}
