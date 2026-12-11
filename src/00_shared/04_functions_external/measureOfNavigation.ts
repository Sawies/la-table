import type { LayoutOfNavigation } from '@/00_shared/01_types/stateOfIndicator.ts';
import { fractionalCenterOfPanels } from '@/00_shared/03_functions_pure/geometryOfNavigation.ts';
import { sizeOfGroup } from '@/00_shared/03_functions_pure/groupOfPanels.ts';

export function panelsOfRail(rail: HTMLElement): HTMLElement[] {
  const panels: HTMLElement[] = [];
  for (const child of rail.children) {
    if (child instanceof HTMLElement) panels.push(child);
  }
  return panels;
}

export function itemsOfPill(pill: HTMLElement): HTMLElement[] {
  return Array.from(pill.querySelectorAll<HTMLElement>('button'));
}

export function measureLayout(
  pill: HTMLElement,
  rail: HTMLElement,
  previousSizeOfGroup: number
): { layout: LayoutOfNavigation; sizeOfGroup: number } {
  const items = itemsOfPill(pill);
  const panels = panelsOfRail(rail);
  const lefts: number[] = [];
  const rights: number[] = [];
  const centers: number[] = [];
  for (const item of items) {
    lefts.push(item.offsetLeft);
    rights.push(item.offsetLeft + item.offsetWidth);
  }
  for (const panel of panels) {
    centers.push(panel.offsetLeft + panel.offsetWidth / 2);
  }
  const measuredSize =
    panels.length > 0 ? sizeOfGroup(rail.clientWidth, panels[0].offsetWidth, items.length, 0) : previousSizeOfGroup;
  return { layout: { items, lefts, rights, centers }, sizeOfGroup: measuredSize };
}

export function visibleCenterOfPanels(layout: LayoutOfNavigation | null, rail: HTMLElement, fallbackIndex: number) {
  if (layout === null) return fallbackIndex;
  return fractionalCenterOfPanels(layout.centers, rail.scrollLeft + rail.clientWidth / 2, fallbackIndex);
}
