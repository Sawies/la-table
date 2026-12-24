import type { PartsOfIndicator, StateOfIndicator } from '@/00_shared/01_types/stateOfIndicator.ts';
import { startFollowingRail } from '@/00_shared/04_functions_external/followingOfIndicator.ts';
import { landIndicatorOnPanel, placeIndicatorAtOnce } from '@/00_shared/04_functions_external/landingOfIndicator.ts';

export interface OptionsOfIndicator {
  pill: HTMLElement;
  indicator: HTMLElement;
  rail: HTMLElement;
  getIndexOfPanel: () => number;
}

export interface ControllerOfIndicator {
  landOn: (indexOfPanel: number) => void;
  timeOfLastScroll: () => number;
  stop: () => void;
}

function stateAtStart(): StateOfIndicator {
  return {
    layout: null,
    sizeOfGroup: 1,
    positionOfIndicator: 0,
    startOfRest: -1,
    countAtRest: -1,
    startOfActiveItems: -1,
    countOfActiveItems: -1,
    indexOfCenterItem: 0,
    isFollowing: false,
    isGestureSettled: true,
    isScrollFromTap: false,
    indexesCoveredBefore: [],
    scrollLeftBefore: 0,
    timeOfLastScroll: 0,
    identifierOfStartFrame: 0,
    identifierOfFollowFrame: 0,
    identifierOfSettleTimeout: null,
    identifierOfTapTimeout: null,
  };
}

export function startIndicatorOfNavigation(options: OptionsOfIndicator): ControllerOfIndicator {
  const { pill, indicator, rail, getIndexOfPanel } = options;
  const parts: PartsOfIndicator = { pill, indicator, rail, state: stateAtStart() };
  let identifierOfPlacement = 0;

  function placeOnChosenPanel(): void {
    placeIndicatorAtOnce(parts, getIndexOfPanel());
  }

  function placeOnNextFrame(): void {
    if (identifierOfPlacement !== 0) return;
    identifierOfPlacement = requestAnimationFrame(() => {
      identifierOfPlacement = 0;
      placeOnChosenPanel();
    });
  }

  const identifierOfFirstFrame = requestAnimationFrame(() => {
    parts.state.indexOfCenterItem = getIndexOfPanel();
    placeOnChosenPanel();
  });
  const observerOfSizes = new ResizeObserver(placeOnNextFrame);
  observerOfSizes.observe(pill);
  observerOfSizes.observe(rail);
  placeOnChosenPanel();
  const stopFollowingRail = startFollowingRail(parts);

  function stop(): void {
    cancelAnimationFrame(identifierOfFirstFrame);
    cancelAnimationFrame(identifierOfPlacement);
    observerOfSizes.disconnect();
    stopFollowingRail();
  }

  return {
    landOn: (indexOfPanel) => landIndicatorOnPanel(parts, indexOfPanel),
    timeOfLastScroll: () => parts.state.timeOfLastScroll,
    stop,
  };
}
