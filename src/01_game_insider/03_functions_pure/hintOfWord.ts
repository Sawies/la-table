const ARTICLE_AT_START = /^(un|une|a|an) /i;

export function hintOfWord(word: string): string {
  return word.replace(ARTICLE_AT_START, '').charAt(0).toUpperCase() + '…';
}
