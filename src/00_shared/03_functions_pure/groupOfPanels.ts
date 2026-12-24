export function sizeOfGroup(
  widthOfContainer: number,
  widthOfPanel: number,
  countOfPanels: number,
  gap: number
): number {
  if (widthOfPanel <= 0) return 1;
  const countThatFits = Math.floor((widthOfContainer + gap) / (widthOfPanel + gap));
  return Math.max(1, Math.min(countOfPanels, countThatFits));
}

export function startOfWindow(indexOfFocus: number, sizeOfWindow: number, countOfPanels: number): number {
  const start = indexOfFocus - Math.floor(sizeOfWindow / 2);
  return Math.max(0, Math.min(countOfPanels - sizeOfWindow, start));
}

export function canBeLastOnTheRight(
  indexOfPanel: number,
  indexOfFocus: number,
  sizeOfWindow: number,
  countOfPanels: number
): boolean {
  if (sizeOfWindow === 1) return true;
  return indexOfPanel >= startOfWindow(indexOfFocus, sizeOfWindow, countOfPanels) + sizeOfWindow - 1;
}
