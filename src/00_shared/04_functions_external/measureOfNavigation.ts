import type { LayoutOfNavigation, PartsOfIndicator } from '@/00_shared/01_types/stateOfIndicator.ts';
import { fractionalCenterOfPanels } from '@/00_shared/03_functions_pure/geometryOfNavigation.ts';
import { sizeOfGroup } from '@/00_shared/03_functions_pure/groupOfPanels.ts';

export interface GroupOfRail {
  sizeOfGroup: number;
  widthOfPanel: number;
  gap: number;
}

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

export function measureGroupOfRail(rail: HTMLElement): GroupOfRail | null {
  const panels = panelsOfRail(rail);
  if (panels.length === 0 || panels[0].offsetWidth === 0) return null;
  const widthOfPanel = panels[0].offsetWidth;
  const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
  return { sizeOfGroup: sizeOfGroup(rail.clientWidth, widthOfPanel, panels.length, gap), widthOfPanel, gap };
}

function measureLayout(pill: HTMLElement, rail: HTMLElement): LayoutOfNavigation {
  const items = itemsOfPill(pill);
  const lefts: number[] = [];
  const rights: number[] = [];
  const centers: number[] = [];
  for (const item of items) {
    lefts.push(item.offsetLeft);
    rights.push(item.offsetLeft + item.offsetWidth);
  }
  for (const panel of panelsOfRail(rail)) {
    centers.push(panel.offsetLeft + panel.offsetWidth / 2);
  }
  return { items, lefts, rights, centers };
}

export function measureIndicator({ pill, rail, state }: PartsOfIndicator): LayoutOfNavigation {
  const group = measureGroupOfRail(rail);
  if (group !== null) state.sizeOfGroup = group.sizeOfGroup;
  state.layout = measureLayout(pill, rail);
  return state.layout;
}

export function visibleCenterOfPanels({ rail, state }: PartsOfIndicator): number {
  if (state.layout === null) return state.indexOfCenterItem;
  const visibleMiddle = rail.scrollLeft + rail.clientWidth / 2;
  return fractionalCenterOfPanels(state.layout.centers, visibleMiddle, state.indexOfCenterItem);
}
