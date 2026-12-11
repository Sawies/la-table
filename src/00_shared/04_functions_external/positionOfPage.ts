export function writePositionOfPanelOfPage(position: number): void {
  document.documentElement.style.setProperty('--position-of-panel', String(position));
}
