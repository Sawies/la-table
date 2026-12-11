import { MILLISECONDS_OF_CLICK_SCROLL } from '@/00_shared/02_constants/rail.ts';
import type { RuntimeOfIndicator, StateOfIndicator } from '@/00_shared/01_types/stateOfIndicator.ts';
import {
  clamp,
  fractionalStartOfWindow,
  indexesCovered,
  snappedStartOfWindow,
  spanOfPill,
} from '@/00_shared/03_functions_pure/geometryOfNavigation.ts';
import { bounceItem } from '@/00_shared/04_functions_external/bounceOfItem.ts';
import { pauseBackground, resumeBackground } from '@/00_shared/04_functions_external/pauseOfBackground.ts';
import { startFollowingRail } from '@/00_shared/04_functions_external/followerOfRail.ts';
import {
  itemsOfPill,
  measureLayout,
  visibleCenterOfPanels,
} from '@/00_shared/04_functions_external/measureOfNavigation.ts';

export interface OptionsOfIndicator {
  pill: HTMLElement;
  indicator: HTMLElement;
  rail: HTMLElement;
  getIndexOfPanel: () => number;
}

export interface IndicatorOfNavigation {
  landOn: (index: number) => void;
  timeOfLastScroll: () => number;
  stop: () => void;
}

function makeState(): StateOfIndicator {
  return {
    layout: null,
    sizeOfGroup: 1,
    position: 0,
    mode: 'idle',
    isGestureSettled: true,
    identifierOfFrame: 0,
    identifierOfIdleTimeout: null,
    indexesCoveredBefore: null,
    startOfActiveWindow: -1,
    sizeOfActiveGroup: -1,
    indexOfActiveCenter: 0,
    startOfRestWindow: -1,
    sizeOfRestGroup: -1,
    scrollLeftBefore: 0,
    timeOfLastScroll: 0,
    isScrollFromClick: false,
    isClickWaitingForSnap: false,
    isFollowPending: false,
    identifierOfClickTimeout: null,
  };
}

export function startIndicatorOfNavigation(options: OptionsOfIndicator): IndicatorOfNavigation {
  const { pill, indicator, rail, getIndexOfPanel } = options;
  const state = makeState();

  function clearClickState(): void {
    if (state.identifierOfClickTimeout !== null) clearTimeout(state.identifierOfClickTimeout);
    state.isScrollFromClick = false;
    state.isClickWaitingForSnap = false;
    resumeBackground();
  }

  function armClickTimeout(): void {
    if (state.identifierOfClickTimeout !== null) clearTimeout(state.identifierOfClickTimeout);
    state.identifierOfClickTimeout = setTimeout(clearClickState, MILLISECONDS_OF_CLICK_SCROLL);
  }

  function countOfItems(): number {
    return state.layout === null ? itemsOfPill(pill).length : state.layout.items.length;
  }

  function currentSizeOfGroup(): number {
    return Math.min(state.sizeOfGroup, countOfItems());
  }

  function measure() {
    const measured = measureLayout(pill, rail, state.sizeOfGroup);
    state.sizeOfGroup = measured.sizeOfGroup;
    state.layout = measured.layout;
    return measured.layout;
  }

  function drawPill(): void {
    if (state.layout === null) return;
    const span = spanOfPill(state.layout.lefts, state.layout.rights, state.position, currentSizeOfGroup());
    if (span === null) return;
    indicator.style.width = span.width + 'px';
    indicator.style.transform = 'translateX(' + span.left + 'px)';
  }

  function updateActiveItems(centerIndex: number): void {
    const items = state.layout === null ? itemsOfPill(pill) : state.layout.items;
    const total = items.length;
    const size = Math.min(state.sizeOfGroup, total);
    const start = clamp(Math.round(centerIndex - (size - 1) / 2), 0, total - size);
    state.indexOfActiveCenter = clamp(Math.round(centerIndex), 0, total - 1);
    if (start === state.startOfActiveWindow && size === state.sizeOfActiveGroup) return;
    state.startOfActiveWindow = start;
    state.sizeOfActiveGroup = size;
    for (let index = 0; index < total; index++) {
      const isActive = index >= start && index < start + size;
      items[index].classList.toggle('is-active', isActive);
      if (isActive) items[index].setAttribute('aria-current', 'page');
      else items[index].removeAttribute('aria-current');
    }
  }

  const runtime: RuntimeOfIndicator = {
    pill,
    indicator,
    rail,
    state,
    measure,
    currentSizeOfGroup,
    drawPill,
    updateActiveItems,
    visibleCenterOfPanels: () => visibleCenterOfPanels(state.layout, rail, state.indexOfActiveCenter),
    fractionalStart: (centerIndex) => fractionalStartOfWindow(centerIndex, currentSizeOfGroup(), countOfItems()),
    snappedStart: (centerIndex) => snappedStartOfWindow(centerIndex, currentSizeOfGroup(), countOfItems()),
    indexesCoveredNow: () => indexesCovered(state.position, currentSizeOfGroup(), countOfItems()),
    clearClickState,
  };
  const follower = startFollowingRail(runtime);

  function bounceNewItems(start: number, size: number, items: HTMLElement[]): void {
    for (let covered = start; covered < start + size; covered++) {
      const isInRest = covered >= state.startOfRestWindow && covered < state.startOfRestWindow + state.sizeOfRestGroup;
      if (items[covered] !== undefined && !isInRest) bounceItem(items[covered]);
    }
  }

  function landOn(index: number): void {
    if (state.identifierOfFrame !== 0) {
      cancelAnimationFrame(state.identifierOfFrame);
      state.identifierOfFrame = 0;
    }
    state.mode = 'idle';
    state.isGestureSettled = true;
    if (state.identifierOfIdleTimeout !== null) clearTimeout(state.identifierOfIdleTimeout);
    state.isScrollFromClick = true;
    state.isClickWaitingForSnap = true;
    pauseBackground();
    const layout = measure();
    const size = currentSizeOfGroup();
    const validIndex = layout.items[index] === undefined ? 0 : index;
    if (layout.items[validIndex] === undefined) return;
    const start = snappedStartOfWindow(validIndex, size, layout.items.length);
    const hasMoved = start !== state.startOfRestWindow || size !== state.sizeOfRestGroup;
    state.position = start;
    indicator.style.transition = '';
    drawPill();
    if (hasMoved) {
      indicator.classList.remove('nav-bar__indicator--land');
      indicator.classList.add('nav-bar__indicator--land');
      bounceNewItems(start, size, layout.items);
    }
    state.startOfRestWindow = start;
    state.sizeOfRestGroup = size;
    updateActiveItems(start + (size - 1) / 2);
    armClickTimeout();
  }

  function repositionWithoutAnimation(): void {
    const layout = measure();
    const total = layout.items.length;
    const size = currentSizeOfGroup();
    const start = snappedStartOfWindow(clamp(getIndexOfPanel(), 0, total - 1), size, total);
    indicator.style.transition = 'none';
    indicator.classList.remove('nav-bar__indicator--land');
    state.position = start;
    state.mode = 'idle';
    drawPill();
    state.startOfRestWindow = start;
    state.sizeOfRestGroup = size;
    state.startOfActiveWindow = -1;
    state.sizeOfActiveGroup = -1;
    updateActiveItems(start + (size - 1) / 2);
  }

  let identifierOfReposition = 0;
  function scheduleReposition(): void {
    if (identifierOfReposition !== 0) return;
    identifierOfReposition = requestAnimationFrame(() => {
      identifierOfReposition = 0;
      repositionWithoutAnimation();
    });
  }

  const identifierOfFirstFrame = requestAnimationFrame(() => {
    state.indexOfActiveCenter = getIndexOfPanel();
    repositionWithoutAnimation();
  });
  const observerOfPill = new ResizeObserver(scheduleReposition);
  const observerOfRail = new ResizeObserver(scheduleReposition);
  observerOfPill.observe(pill);
  observerOfRail.observe(rail);
  repositionWithoutAnimation();
  rail.addEventListener('scroll', follower.onRailScroll, { passive: true });
  rail.addEventListener('wheel', follower.onUserGesture, { passive: true });
  rail.addEventListener('touchstart', follower.onUserGesture, { passive: true });
  rail.addEventListener('scrollend', follower.onRailScrollEnd, { passive: true });

  function stop(): void {
    cancelAnimationFrame(identifierOfFirstFrame);
    cancelAnimationFrame(state.identifierOfFrame);
    cancelAnimationFrame(identifierOfReposition);
    if (state.identifierOfIdleTimeout !== null) clearTimeout(state.identifierOfIdleTimeout);
    if (state.identifierOfClickTimeout !== null) clearTimeout(state.identifierOfClickTimeout);
    observerOfPill.disconnect();
    observerOfRail.disconnect();
    resumeBackground();
    rail.removeEventListener('scroll', follower.onRailScroll);
    rail.removeEventListener('wheel', follower.onUserGesture);
    rail.removeEventListener('touchstart', follower.onUserGesture);
    rail.removeEventListener('scrollend', follower.onRailScrollEnd);
  }

  return { landOn, timeOfLastScroll: () => state.timeOfLastScroll, stop };
}
