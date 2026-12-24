import type { PartsOfIndicator } from '@/00_shared/01_types/stateOfIndicator.ts';
import { clamp } from '@/00_shared/03_functions_pure/geometryOfNavigation.ts';
import { startOfWindow } from '@/00_shared/03_functions_pure/groupOfPanels.ts';
import { bounceItem } from '@/00_shared/04_functions_external/bounceOfItem.ts';
import {
  countOfCoveredItems,
  drawIndicator,
  restIndicatorAt,
} from '@/00_shared/04_functions_external/drawingOfIndicator.ts';
import { ignoreScrollsOfTap, stopFollowing } from '@/00_shared/04_functions_external/followingOfIndicator.ts';
import { measureIndicator } from '@/00_shared/04_functions_external/measureOfNavigation.ts';

function bounceItemsJoiningRest(parts: PartsOfIndicator, start: number, count: number): void {
  const { layout, startOfRest, countAtRest } = parts.state;
  if (layout === null) return;
  for (let index = start; index < start + count; index++) {
    const wasCovered = index >= startOfRest && index < startOfRest + countAtRest;
    if (layout.items[index] !== undefined && !wasCovered) bounceItem(layout.items[index]);
  }
}

export function landIndicatorOnPanel(parts: PartsOfIndicator, indexOfPanel: number): void {
  const { indicator, state } = parts;
  stopFollowing(state);
  const total = measureIndicator(parts).items.length;
  if (total === 0) return;
  const count = countOfCoveredItems(parts);
  const start = startOfWindow(clamp(indexOfPanel, 0, total - 1), count, total);
  const hasMoved = start !== state.startOfRest || count !== state.countAtRest;
  state.positionOfIndicator = start;
  indicator.style.transition = '';
  drawIndicator(parts);
  if (hasMoved) {
    indicator.classList.remove('nav-bar__indicator--land');
    indicator.classList.add('nav-bar__indicator--land');
    bounceItemsJoiningRest(parts, start, count);
  }
  restIndicatorAt(parts, start, count);
  ignoreScrollsOfTap(state);
}

export function placeIndicatorAtOnce(parts: PartsOfIndicator, indexOfPanel: number): void {
  const { indicator, state } = parts;
  const total = measureIndicator(parts).items.length;
  const count = countOfCoveredItems(parts);
  const start = startOfWindow(clamp(indexOfPanel, 0, total - 1), count, total);
  indicator.style.transition = 'none';
  indicator.classList.remove('nav-bar__indicator--land');
  state.positionOfIndicator = start;
  state.isFollowing = false;
  drawIndicator(parts);
  state.startOfActiveItems = -1;
  state.countOfActiveItems = -1;
  restIndicatorAt(parts, start, count);
}
