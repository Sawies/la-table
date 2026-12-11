export interface LayoutOfNavigation {
  items: HTMLElement[];
  lefts: number[];
  rights: number[];
  centers: number[];
}

export interface StateOfIndicator {
  layout: LayoutOfNavigation | null;
  sizeOfGroup: number;
  position: number;
  mode: 'idle' | 'following';
  isGestureSettled: boolean;
  identifierOfFrame: number;
  identifierOfIdleTimeout: ReturnType<typeof setTimeout> | null;
  indexesCoveredBefore: number[] | null;
  startOfActiveWindow: number;
  sizeOfActiveGroup: number;
  indexOfActiveCenter: number;
  startOfRestWindow: number;
  sizeOfRestGroup: number;
  scrollLeftBefore: number;
  timeOfLastScroll: number;
  isScrollFromClick: boolean;
  isClickWaitingForSnap: boolean;
  isFollowPending: boolean;
  identifierOfClickTimeout: ReturnType<typeof setTimeout> | null;
}

export interface RuntimeOfIndicator {
  pill: HTMLElement;
  indicator: HTMLElement;
  rail: HTMLElement;
  state: StateOfIndicator;
  measure: () => LayoutOfNavigation;
  currentSizeOfGroup: () => number;
  drawPill: () => void;
  updateActiveItems: (centerIndex: number) => void;
  visibleCenterOfPanels: () => number;
  fractionalStart: (centerIndex: number) => number;
  snappedStart: (centerIndex: number) => number;
  indexesCoveredNow: () => number[];
  clearClickState: () => void;
}

export interface FollowerOfRail {
  onRailScroll: () => void;
  onUserGesture: () => void;
  onRailScrollEnd: () => void;
}
