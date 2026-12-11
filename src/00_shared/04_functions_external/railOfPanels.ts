import { MILLISECONDS_OF_QUIET_BEFORE_SETTLED } from '@/00_shared/02_constants/rail.ts';
import { indexOfNearestPanel } from '@/00_shared/03_functions_pure/indexOfNearestPanel.ts';
import { positionOfRail } from '@/00_shared/03_functions_pure/positionOfRail.ts';
import { writePositionOfPanelOfPage } from '@/00_shared/04_functions_external/positionOfPage.ts';
import { prefersReducedMotion } from '@/00_shared/04_functions_external/prefersReducedMotion.ts';

export function startWatchingPanelsOfRail(rail: HTMLElement, onSettle: (indexOfPanel: number) => void): () => void {
  let identifierOfTimeout: ReturnType<typeof setTimeout> | undefined;
  let identifierOfFrame = 0;

  function writePosition(): void {
    identifierOfFrame = 0;
    writePositionOfPanelOfPage(positionOfRail(rail.scrollLeft, rail.clientWidth, rail.children.length));
  }

  function onScroll(): void {
    if (identifierOfFrame === 0) identifierOfFrame = requestAnimationFrame(writePosition);
    clearTimeout(identifierOfTimeout);
    identifierOfTimeout = setTimeout(() => {
      onSettle(indexOfNearestPanel(rail.scrollLeft, rail.clientWidth, rail.children.length));
    }, MILLISECONDS_OF_QUIET_BEFORE_SETTLED);
  }

  rail.addEventListener('scroll', onScroll, { passive: true });
  writePosition();
  return () => {
    clearTimeout(identifierOfTimeout);
    cancelAnimationFrame(identifierOfFrame);
    rail.removeEventListener('scroll', onScroll);
  };
}

export function scrollRailToPanel(rail: HTMLElement, indexOfPanel: number, isSmooth: boolean): void {
  const indexOfNearest = indexOfNearestPanel(rail.scrollLeft, rail.clientWidth, rail.children.length);
  if (indexOfNearest === indexOfPanel && isSmooth) return;
  const behavior = isSmooth && !prefersReducedMotion() ? 'smooth' : 'instant';
  rail.scrollTo({ left: indexOfPanel * rail.clientWidth, behavior });
}
