import { MILLISECONDS_OF_CLICK_SCROLL, MILLISECONDS_OF_LONGEST_GESTURE } from '@/00_shared/02_constants/rail.ts';
import type { PartsOfIndicator, StateOfIndicator } from '@/00_shared/01_types/stateOfIndicator.ts';
import {
  fractionalStartOfWindow,
  indexesCovered,
  snappedStartOfWindow,
} from '@/00_shared/03_functions_pure/geometryOfNavigation.ts';
import { bounceItem } from '@/00_shared/04_functions_external/bounceOfItem.ts';
import {
  countOfCoveredItems,
  countOfItems,
  drawIndicator,
  markActiveItems,
  restIndicatorAt,
} from '@/00_shared/04_functions_external/drawingOfIndicator.ts';
import { measureIndicator, visibleCenterOfPanels } from '@/00_shared/04_functions_external/measureOfNavigation.ts';

export function stopFollowing(state: StateOfIndicator): void {
  cancelAnimationFrame(state.identifierOfFollowFrame);
  state.identifierOfFollowFrame = 0;
  if (state.identifierOfSettleTimeout !== null) clearTimeout(state.identifierOfSettleTimeout);
  state.isFollowing = false;
  state.isGestureSettled = true;
}

function listenToScrollsAgain(state: StateOfIndicator): void {
  if (state.identifierOfTapTimeout !== null) clearTimeout(state.identifierOfTapTimeout);
  state.isScrollFromTap = false;
}

export function ignoreScrollsOfTap(state: StateOfIndicator): void {
  if (state.identifierOfTapTimeout !== null) clearTimeout(state.identifierOfTapTimeout);
  state.isScrollFromTap = true;
  state.identifierOfTapTimeout = setTimeout(() => listenToScrollsAgain(state), MILLISECONDS_OF_CLICK_SCROLL);
}

function settleGesture(parts: PartsOfIndicator): void {
  const { state } = parts;
  if (state.isGestureSettled || state.layout === null || state.layout.items.length === 0) return;
  stopFollowing(state);
  const count = countOfCoveredItems(parts);
  const start = snappedStartOfWindow(visibleCenterOfPanels(parts), count, countOfItems(parts));
  state.positionOfIndicator = start;
  drawIndicator(parts);
  restIndicatorAt(parts, start, count);
}

function bounceNewlyCovered(parts: PartsOfIndicator): void {
  const { rail, state } = parts;
  const hasMoved = Math.abs(rail.scrollLeft - state.scrollLeftBefore) > 0.5;
  state.scrollLeftBefore = rail.scrollLeft;
  if (!hasMoved || state.layout === null) return;
  const coveredNow = indexesCovered(state.positionOfIndicator, countOfCoveredItems(parts), countOfItems(parts));
  for (const index of coveredNow) {
    const item = state.layout.items[index];
    if (!state.indexesCoveredBefore.includes(index) && item !== undefined) bounceItem(item);
  }
  state.indexesCoveredBefore = coveredNow;
}

function moveWithRail(parts: PartsOfIndicator): void {
  const centerIndex = visibleCenterOfPanels(parts);
  const count = countOfCoveredItems(parts);
  parts.state.positionOfIndicator = fractionalStartOfWindow(centerIndex, count, countOfItems(parts));
  drawIndicator(parts);
  markActiveItems(parts, centerIndex);
}

function followOneFrame(parts: PartsOfIndicator): void {
  const { state } = parts;
  state.identifierOfFollowFrame = 0;
  if (!state.isFollowing) return;
  moveWithRail(parts);
  bounceNewlyCovered(parts);
  state.identifierOfFollowFrame = requestAnimationFrame(() => followOneFrame(parts));
}

function beginFollowing(parts: PartsOfIndicator): void {
  const { indicator, rail, state } = parts;
  state.identifierOfStartFrame = 0;
  if (state.isGestureSettled) return;
  measureIndicator(parts);
  indicator.style.transition = 'none';
  indicator.classList.remove('nav-bar__indicator--land');
  moveWithRail(parts);
  const count = countOfCoveredItems(parts);
  state.indexesCoveredBefore = indexesCovered(state.positionOfIndicator, count, countOfItems(parts));
  state.scrollLeftBefore = rail.scrollLeft;
  state.isFollowing = true;
  if (state.identifierOfFollowFrame === 0) {
    state.identifierOfFollowFrame = requestAnimationFrame(() => followOneFrame(parts));
  }
}

export function startFollowingRail(parts: PartsOfIndicator): () => void {
  const { rail, state } = parts;

  function onScroll(): void {
    if (state.isScrollFromTap) return;
    state.timeOfLastScroll = Date.now();
    if (!state.isFollowing && state.identifierOfStartFrame === 0) {
      state.identifierOfStartFrame = requestAnimationFrame(() => beginFollowing(parts));
    }
    state.isGestureSettled = false;
    if (state.identifierOfSettleTimeout !== null) clearTimeout(state.identifierOfSettleTimeout);
    state.identifierOfSettleTimeout = setTimeout(() => settleGesture(parts), MILLISECONDS_OF_LONGEST_GESTURE);
  }

  function onFingerOrWheel(): void {
    if (state.isScrollFromTap) listenToScrollsAgain(state);
  }

  function onScrollEnd(): void {
    if (!state.isScrollFromTap) settleGesture(parts);
  }

  rail.addEventListener('scroll', onScroll, { passive: true });
  rail.addEventListener('wheel', onFingerOrWheel, { passive: true });
  rail.addEventListener('touchstart', onFingerOrWheel, { passive: true });
  rail.addEventListener('scrollend', onScrollEnd, { passive: true });

  return () => {
    rail.removeEventListener('scroll', onScroll);
    rail.removeEventListener('wheel', onFingerOrWheel);
    rail.removeEventListener('touchstart', onFingerOrWheel);
    rail.removeEventListener('scrollend', onScrollEnd);
    cancelAnimationFrame(state.identifierOfStartFrame);
    stopFollowing(state);
    listenToScrollsAgain(state);
  };
}
