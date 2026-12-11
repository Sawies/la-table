import { MILLISECONDS_OF_QUIET_BEFORE_SETTLED } from '@/00_shared/02_constants/rail.ts';
import { indexOfNearestPanel } from '@/00_shared/03_functions_pure/indexOfNearestPanel.ts';
import { prefersReducedMotion } from '@/00_shared/04_functions_external/prefersReducedMotion.ts';

export function startWatchingPanelsOfRail(rail: HTMLElement, onSettle: (indexOfPanel: number) => void): () => void {
  let identifierOfTimeout: ReturnType<typeof setTimeout> | undefined;

  function onScroll(): void {
    clearTimeout(identifierOfTimeout);
    identifierOfTimeout = setTimeout(() => {
      onSettle(indexOfNearestPanel(rail.scrollLeft, rail.clientWidth, rail.children.length));
    }, MILLISECONDS_OF_QUIET_BEFORE_SETTLED);
  }

  rail.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    clearTimeout(identifierOfTimeout);
    rail.removeEventListener('scroll', onScroll);
  };
}

export function scrollRailToPanel(rail: HTMLElement, indexOfPanel: number, isSmooth: boolean): void {
  const behavior = isSmooth && !prefersReducedMotion() ? 'smooth' : 'instant';
  rail.scrollTo({ left: indexOfPanel * rail.clientWidth, behavior });
}
