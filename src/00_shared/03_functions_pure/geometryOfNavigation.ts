export interface SpanOfPill {
  left: number;
  width: number;
}

export function clamp(value: number, minimum: number, maximum: number): number {
  return Math.max(minimum, Math.min(maximum, value));
}

function interpolate(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

function interpolateAt(values: number[], fractionalIndex: number): number {
  const lowIndex = clamp(Math.floor(fractionalIndex), 0, values.length - 1);
  const highIndex = Math.min(values.length - 1, lowIndex + 1);
  return interpolate(values[lowIndex], values[highIndex], fractionalIndex - lowIndex);
}

export function fractionalCenterOfPanels(centers: number[], visibleMiddle: number, fallbackIndex: number): number {
  if (centers.length < 2) return fallbackIndex;
  if (visibleMiddle <= centers[0]) return 0;
  if (visibleMiddle >= centers[centers.length - 1]) return centers.length - 1;
  let index = 0;
  while (index < centers.length - 1 && visibleMiddle > centers[index + 1]) {
    index += 1;
  }
  return index + (visibleMiddle - centers[index]) / (centers[index + 1] - centers[index]);
}

export function fractionalStartOfWindow(centerIndex: number, sizeOfWindow: number, countOfPanels: number): number {
  return clamp(centerIndex - (sizeOfWindow - 1) / 2, 0, countOfPanels - sizeOfWindow);
}

export function snappedStartOfWindow(centerIndex: number, sizeOfWindow: number, countOfPanels: number): number {
  return clamp(Math.round(centerIndex - (sizeOfWindow - 1) / 2), 0, countOfPanels - sizeOfWindow);
}

export function indexesCovered(position: number, sizeOfWindow: number, countOfPanels: number): number[] {
  const start = clamp(Math.round(position), 0, countOfPanels - sizeOfWindow);
  const indexes: number[] = [];
  for (let index = start; index < start + sizeOfWindow; index++) {
    indexes.push(index);
  }
  return indexes;
}

export function spanOfPill(
  lefts: number[],
  rights: number[],
  position: number,
  sizeOfWindow: number
): SpanOfPill | null {
  if (lefts.length === 0) return null;
  const left = interpolateAt(lefts, position);
  const right = interpolateAt(rights, clamp(position + sizeOfWindow - 1, 0, rights.length - 1));
  return { left, width: right - left };
}
