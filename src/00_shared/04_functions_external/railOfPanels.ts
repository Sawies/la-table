import {
  MILLISECONDS_OF_INSTANT_SCROLL,
  MILLISECONDS_OF_QUIET_BEFORE_SETTLED,
  MILLISECONDS_OF_SMOOTH_SCROLL,
} from '@/00_shared/02_constants/rail.ts';
import { sizeOfGroup, startOfWindow } from '@/00_shared/03_functions_pure/groupOfPanels.ts';
import { panelsOfRail } from '@/00_shared/04_functions_external/measureOfNavigation.ts';
import { prefersReducedMotion } from '@/00_shared/04_functions_external/prefersReducedMotion.ts';

export interface OptionsOfRail {
  getIndexOfPanel: () => number;
  onChoose: (indexOfPanel: number) => void;
}

export interface ControllerOfRail {
  moveTo: (indexOfPanel: number) => void;
  measureAgain: () => void;
  stop: () => void;
}

export function startSyncingRail(rail: HTMLElement, options: OptionsOfRail): ControllerOfRail {
  let sizeOfCurrentGroup = 1;
  let edgeInPixels = 0;
  let timeToStopSuppressing = 0;
  let indexChosenByScroll: number | null = null;
  let isPlaced = false;
  let identifierOfSettle: ReturnType<typeof setTimeout> | undefined;
  let identifierOfFrame = 0;
  let identifierOfResize = 0;
  let widthBefore = 0;

  function countOfPanels(): number {
    return panelsOfRail(rail).length;
  }

  function measureGroup(): void {
    const panels = panelsOfRail(rail);
    if (panels.length === 0 || panels[0].offsetWidth === 0) return;
    const widthOfPanel = panels[0].offsetWidth;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    sizeOfCurrentGroup = sizeOfGroup(rail.clientWidth, widthOfPanel, panels.length, gap);
    const widthOfGroup = sizeOfCurrentGroup * widthOfPanel + (sizeOfCurrentGroup - 1) * gap;
    edgeInPixels = Math.max(0, (rail.clientWidth - widthOfGroup) / 2);
    rail.classList.toggle('rail-of-panels--groups', sizeOfCurrentGroup > 1);
    rail.classList.toggle('rail-of-panels--all', sizeOfCurrentGroup >= panels.length);
    rail.style.setProperty('--edge-of-rail', 'max(env(safe-area-inset-left, 0px), ' + edgeInPixels + 'px)');
  }

  function centerWindow(indexOfAnchor: number, isSmooth: boolean): void {
    const start = startOfWindow(indexOfAnchor, sizeOfCurrentGroup, countOfPanels());
    const behavior = isSmooth && !prefersReducedMotion() ? 'smooth' : 'auto';
    const duration = behavior === 'smooth' ? MILLISECONDS_OF_SMOOTH_SCROLL : MILLISECONDS_OF_INSTANT_SCROLL;
    timeToStopSuppressing = Date.now() + duration;
    const panel = panelsOfRail(rail)[start];
    if (panel !== undefined) panel.scrollIntoView({ inline: 'start', block: 'nearest', behavior });
  }

  function indexOfSnappedStart(): number {
    const target = rail.scrollLeft + edgeInPixels;
    let indexOfBest = 0;
    let distanceOfBest = Infinity;
    const panels = panelsOfRail(rail);
    for (let start = 0; start <= panels.length - sizeOfCurrentGroup; start++) {
      const distance = Math.abs(panels[start].offsetLeft - target);
      if (distance < distanceOfBest) {
        distanceOfBest = distance;
        indexOfBest = start;
      }
    }
    return indexOfBest;
  }

  function settleAfterScroll(): void {
    const start = indexOfSnappedStart();
    const count = countOfPanels();
    if (startOfWindow(options.getIndexOfPanel(), sizeOfCurrentGroup, count) === start) return;
    const indexOfRepresentative = start + Math.floor((sizeOfCurrentGroup - 1) / 2);
    if (indexOfRepresentative === options.getIndexOfPanel()) return;
    indexChosenByScroll = indexOfRepresentative;
    options.onChoose(indexOfRepresentative);
  }

  function onScroll(): void {
    if (Date.now() < timeToStopSuppressing) return;
    clearTimeout(identifierOfSettle);
    identifierOfSettle = setTimeout(settleAfterScroll, MILLISECONDS_OF_QUIET_BEFORE_SETTLED);
  }

  function placeWhenMeasurable(): void {
    const panels = panelsOfRail(rail);
    if (rail.clientWidth === 0 || panels.length === 0 || panels[0].offsetWidth === 0) {
      identifierOfFrame = requestAnimationFrame(placeWhenMeasurable);
      return;
    }
    measureGroup();
    centerWindow(options.getIndexOfPanel(), false);
    isPlaced = true;
  }

  function onResize(): void {
    if (identifierOfResize !== 0) return;
    identifierOfResize = requestAnimationFrame(() => {
      identifierOfResize = 0;
      if (rail.clientWidth === 0 || rail.clientWidth === widthBefore) return;
      widthBefore = rail.clientWidth;
      measureGroup();
      centerWindow(options.getIndexOfPanel(), false);
    });
  }

  function moveTo(indexOfPanel: number): void {
    if (!isPlaced) return;
    if (indexChosenByScroll === indexOfPanel) {
      indexChosenByScroll = null;
      return;
    }
    centerWindow(indexOfPanel, true);
  }

  function measureAgain(): void {
    if (!isPlaced) return;
    measureGroup();
    centerWindow(options.getIndexOfPanel(), true);
  }

  identifierOfFrame = requestAnimationFrame(() => {
    identifierOfFrame = requestAnimationFrame(placeWhenMeasurable);
  });
  rail.addEventListener('scroll', onScroll, { passive: true });
  const observerOfRail = new ResizeObserver(onResize);
  observerOfRail.observe(rail);

  function stop(): void {
    clearTimeout(identifierOfSettle);
    cancelAnimationFrame(identifierOfFrame);
    cancelAnimationFrame(identifierOfResize);
    rail.removeEventListener('scroll', onScroll);
    observerOfRail.disconnect();
  }

  return { moveTo, measureAgain, stop };
}
