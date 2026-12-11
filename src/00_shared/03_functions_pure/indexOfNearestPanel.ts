export function indexOfNearestPanel(scrollLeft: number, widthOfPanel: number, countOfPanels: number): number {
  if (widthOfPanel <= 0 || countOfPanels <= 0) return 0;
  const index = Math.round(scrollLeft / widthOfPanel);
  return Math.min(Math.max(index, 0), countOfPanels - 1);
}
