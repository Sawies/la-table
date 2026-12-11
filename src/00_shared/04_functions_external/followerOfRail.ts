import { MILLISECONDS_OF_LONGEST_GESTURE } from '@/00_shared/02_constants/rail.ts';
import type { FollowerOfRail, RuntimeOfIndicator } from '@/00_shared/01_types/stateOfIndicator.ts';
import { bounceItem } from '@/00_shared/04_functions_external/bounceOfItem.ts';
import { pauseBackground, resumeBackground } from '@/00_shared/04_functions_external/pauseOfBackground.ts';

export function startFollowingRail(runtime: RuntimeOfIndicator): FollowerOfRail {
  const { indicator, rail, state } = runtime;

  function ensureAnimationLoop(): void {
    if (state.identifierOfFrame === 0) state.identifierOfFrame = requestAnimationFrame(animateFrame);
  }

  function settleGesture(): void {
    if (state.isGestureSettled || state.layout === null || state.layout.items.length === 0) return;
    state.isGestureSettled = true;
    resumeBackground();
    if (state.identifierOfIdleTimeout !== null) clearTimeout(state.identifierOfIdleTimeout);
    const size = runtime.currentSizeOfGroup();
    const finalStart = runtime.snappedStart(runtime.visibleCenterOfPanels());
    state.position = finalStart;
    state.mode = 'idle';
    runtime.drawPill();
    state.startOfRestWindow = finalStart;
    state.sizeOfRestGroup = size;
    state.indexesCoveredBefore = null;
    runtime.updateActiveItems(finalStart + (size - 1) / 2);
    if (state.identifierOfFrame !== 0) {
      cancelAnimationFrame(state.identifierOfFrame);
      state.identifierOfFrame = 0;
    }
  }

  function bounceNewlyCovered(): void {
    const hasMoved = Math.abs(rail.scrollLeft - state.scrollLeftBefore) > 0.5;
    state.scrollLeftBefore = rail.scrollLeft;
    if (!hasMoved || state.indexesCoveredBefore === null || state.layout === null) return;
    const coveredNow = runtime.indexesCoveredNow();
    for (const index of coveredNow) {
      const item = state.layout.items[index];
      if (!state.indexesCoveredBefore.includes(index) && item !== undefined) bounceItem(item);
    }
    state.indexesCoveredBefore = coveredNow;
  }

  function animateFrame(): void {
    state.identifierOfFrame = 0;
    if (state.mode !== 'following') return;
    const centerIndex = runtime.visibleCenterOfPanels();
    state.position = runtime.fractionalStart(centerIndex);
    runtime.drawPill();
    runtime.updateActiveItems(centerIndex);
    bounceNewlyCovered();
    ensureAnimationLoop();
  }

  function beginFollowing(): void {
    state.isFollowPending = false;
    runtime.measure();
    indicator.style.transition = 'none';
    indicator.classList.remove('nav-bar__indicator--land');
    state.position = runtime.fractionalStart(runtime.visibleCenterOfPanels());
    state.indexesCoveredBefore = runtime.indexesCoveredNow();
    state.scrollLeftBefore = rail.scrollLeft;
    state.mode = 'following';
    ensureAnimationLoop();
  }

  function onRailScroll(): void {
    if (state.isScrollFromClick) return;
    state.timeOfLastScroll = Date.now();
    pauseBackground();
    if (state.mode !== 'following' && !state.isFollowPending) {
      state.isFollowPending = true;
      requestAnimationFrame(beginFollowing);
    }
    state.isGestureSettled = false;
    if (state.identifierOfIdleTimeout !== null) clearTimeout(state.identifierOfIdleTimeout);
    state.identifierOfIdleTimeout = setTimeout(settleGesture, MILLISECONDS_OF_LONGEST_GESTURE);
  }

  function onUserGesture(): void {
    if (state.isScrollFromClick) runtime.clearClickState();
  }

  function onRailScrollEnd(): void {
    if (state.isClickWaitingForSnap) return;
    settleGesture();
  }

  return { onRailScroll, onUserGesture, onRailScrollEnd };
}
