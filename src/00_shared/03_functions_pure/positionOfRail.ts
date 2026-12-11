export function positionOfRail(scrollLeft: number, widthOfPanel: number, countOfPanels: number): number {
  if (widthOfPanel <= 0 || countOfPanels <= 0) return 0;
  const position = scrollLeft / widthOfPanel;
  return Math.min(Math.max(position, 0), countOfPanels - 1);
}
