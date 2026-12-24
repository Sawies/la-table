export interface LayoutOfNavigation {
  items: HTMLElement[];
  lefts: number[];
  rights: number[];
  centers: number[];
}

export interface StateOfIndicator {
  layout: LayoutOfNavigation | null;
  sizeOfGroup: number;
  positionOfIndicator: number;
  startOfRest: number;
  countAtRest: number;
  startOfActiveItems: number;
  countOfActiveItems: number;
  indexOfCenterItem: number;
  isFollowing: boolean;
  isGestureSettled: boolean;
  isScrollFromTap: boolean;
  indexesCoveredBefore: number[];
  scrollLeftBefore: number;
  timeOfLastScroll: number;
  identifierOfStartFrame: number;
  identifierOfFollowFrame: number;
  identifierOfSettleTimeout: ReturnType<typeof setTimeout> | null;
  identifierOfTapTimeout: ReturnType<typeof setTimeout> | null;
}

export interface PartsOfIndicator {
  pill: HTMLElement;
  indicator: HTMLElement;
  rail: HTMLElement;
  state: StateOfIndicator;
}
