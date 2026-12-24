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

export function startOfNearestWindow(leftsOfPanels: number[], leftOfView: number, sizeOfWindow: number): number {
  let startOfNearest = 0;
  let distanceOfNearest = Infinity;
  for (let start = 0; start <= leftsOfPanels.length - sizeOfWindow; start++) {
    const distance = Math.abs(leftsOfPanels[start] - leftOfView);
    if (distance >= distanceOfNearest) continue;
    distanceOfNearest = distance;
    startOfNearest = start;
  }
  return startOfNearest;
}
