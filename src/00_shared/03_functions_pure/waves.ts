import type { Waves } from '@/00_shared/01_types/fieldOfWater.ts';
import type { ChannelsOfColor } from '@/00_shared/01_types/channelsOfColor.ts';
import {
  DAMPING_OF_WAVES,
  MAXIMUM_AMPLITUDE_OF_WAVES,
  NOISE_FLOOR_OF_WAVES,
  RADIUS_OF_DROP_IN_CELLS,
} from '@/00_shared/02_constants/water.ts';

export function makeWaves(columns: number, rows: number): Waves {
  const count = columns * rows;
  return {
    columns,
    rows,
    current: new Float32Array(count),
    previous: new Float32Array(count),
    spare: new Float32Array(count),
    rawGlints: new Float32Array(count),
    smoothGlints: new Float32Array(count),
  };
}

export function dropOnWaves(waves: Waves, column: number, row: number, strength: number): Waves {
  const current = Float32Array.from(waves.current);
  for (let offsetY = -RADIUS_OF_DROP_IN_CELLS; offsetY <= RADIUS_OF_DROP_IN_CELLS; offsetY++) {
    for (let offsetX = -RADIUS_OF_DROP_IN_CELLS; offsetX <= RADIUS_OF_DROP_IN_CELLS; offsetX++) {
      const x = column + offsetX;
      const y = row + offsetY;
      const distance = Math.hypot(offsetX, offsetY);
      const isInside = x >= 0 && x < waves.columns && y >= 0 && y < waves.rows;
      if (!isInside || distance > RADIUS_OF_DROP_IN_CELLS) continue;
      const falloff = 1 - distance / RADIUS_OF_DROP_IN_CELLS;
      const lowered = current[y * waves.columns + x] - strength * falloff;
      current[y * waves.columns + x] = Math.max(
        -MAXIMUM_AMPLITUDE_OF_WAVES,
        Math.min(MAXIMUM_AMPLITUDE_OF_WAVES, lowered)
      );
    }
  }
  return { ...waves, current };
}

export function propagateWaves(waves: Waves): Waves {
  const { columns, rows, current, previous, spare: next } = waves;
  for (let y = 0; y < rows; y++) {
    const up = y > 0 ? y - 1 : y;
    const down = y < rows - 1 ? y + 1 : y;
    for (let x = 0; x < columns; x++) {
      const left = x > 0 ? x - 1 : x;
      const right = x < columns - 1 ? x + 1 : x;
      const index = y * columns + x;
      const sum =
        current[y * columns + left] +
        current[y * columns + right] +
        current[up * columns + x] +
        current[down * columns + x];
      const value = (sum / 2 - previous[index]) * DAMPING_OF_WAVES;
      next[index] = Math.abs(value) < NOISE_FLOOR_OF_WAVES ? 0 : value;
    }
  }
  return { ...waves, current: next, previous: current, spare: previous };
}

export function glintsOfWaves(waves: Waves, angleOfLight: number): Float32Array {
  const { columns, rows, current, rawGlints: raw, smoothGlints: smooth } = waves;
  const lightX = Math.cos(angleOfLight);
  const lightY = Math.sin(angleOfLight);
  for (let y = 0; y < rows; y++) {
    const up = y > 0 ? y - 1 : y;
    const down = y < rows - 1 ? y + 1 : y;
    for (let x = 0; x < columns; x++) {
      const left = x > 0 ? x - 1 : x;
      const right = x < columns - 1 ? x + 1 : x;
      const slopeX = current[y * columns + left] - current[y * columns + right];
      const slopeY = current[up * columns + x] - current[down * columns + x];
      const lit = slopeX * lightX + slopeY * lightY;
      raw[y * columns + x] = lit > 0 ? Math.pow(lit * 0.1, 1.7) : 0;
    }
  }

  for (let y = 0; y < rows; y++) {
    const up = y > 0 ? y - 1 : y;
    const down = y < rows - 1 ? y + 1 : y;
    for (let x = 0; x < columns; x++) {
      const left = x > 0 ? x - 1 : x;
      const right = x < columns - 1 ? x + 1 : x;
      const neighbors =
        raw[y * columns + left] + raw[y * columns + right] + raw[up * columns + x] + raw[down * columns + x];
      smooth[y * columns + x] = (raw[y * columns + x] * 4 + neighbors) / 8;
    }
  }
  return smooth;
}

export function mixOfColors(first: ChannelsOfColor, second: ChannelsOfColor, shareOfSecond: number): ChannelsOfColor {
  return {
    red: first.red + (second.red - first.red) * shareOfSecond,
    green: first.green + (second.green - first.green) * shareOfSecond,
    blue: first.blue + (second.blue - first.blue) * shareOfSecond,
  };
}
