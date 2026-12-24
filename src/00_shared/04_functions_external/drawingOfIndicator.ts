import type { PartsOfIndicator } from '@/00_shared/01_types/stateOfIndicator.ts';
import { clamp, spanOfPill } from '@/00_shared/03_functions_pure/geometryOfNavigation.ts';
import { itemsOfPill } from '@/00_shared/04_functions_external/measureOfNavigation.ts';

function itemsOfParts({ pill, state }: PartsOfIndicator): HTMLElement[] {
  return state.layout === null ? itemsOfPill(pill) : state.layout.items;
}

export function countOfItems(parts: PartsOfIndicator): number {
  return itemsOfParts(parts).length;
}

export function countOfCoveredItems(parts: PartsOfIndicator): number {
  return Math.min(parts.state.sizeOfGroup, countOfItems(parts));
}

export function drawIndicator(parts: PartsOfIndicator): void {
  const { indicator, state } = parts;
  if (state.layout === null) return;
  const { lefts, rights } = state.layout;
  const span = spanOfPill(lefts, rights, state.positionOfIndicator, countOfCoveredItems(parts));
  if (span === null) return;
  indicator.style.width = span.width + 'px';
  indicator.style.transform = 'translateX(' + span.left + 'px)';
}

export function markActiveItems(parts: PartsOfIndicator, centerIndex: number): void {
  const { state } = parts;
  const items = itemsOfParts(parts);
  const count = countOfCoveredItems(parts);
  const start = clamp(Math.round(centerIndex - (count - 1) / 2), 0, items.length - count);
  state.indexOfCenterItem = clamp(Math.round(centerIndex), 0, items.length - 1);
  if (start === state.startOfActiveItems && count === state.countOfActiveItems) return;
  state.startOfActiveItems = start;
  state.countOfActiveItems = count;
  for (let index = 0; index < items.length; index++) {
    const isActive = index >= start && index < start + count;
    items[index].classList.toggle('is-active', isActive);
    if (isActive) items[index].setAttribute('aria-current', 'page');
    else items[index].removeAttribute('aria-current');
  }
}

export function restIndicatorAt(parts: PartsOfIndicator, start: number, count: number): void {
  parts.state.startOfRest = start;
  parts.state.countAtRest = count;
  markActiveItems(parts, start + (count - 1) / 2);
}
