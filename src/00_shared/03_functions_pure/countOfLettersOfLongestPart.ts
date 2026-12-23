export function countOfLettersOfLongestPart(text: string): number {
  let count = 0;
  for (const part of text.split(/[\s-]/)) {
    count = Math.max(count, part.length);
  }
  return count;
}
