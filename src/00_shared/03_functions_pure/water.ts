import type { Crumb, FieldOfWater, Fish } from '@/00_shared/01_types/fieldOfWater.ts';
import type { ChannelsOfColor } from '@/00_shared/01_types/channelsOfColor.ts';
import {
  COUNT_OF_FISH,
  ENERGY_PER_TAP,
  MAXIMUM_ENERGY,
  SECONDS_OF_CRUMB_LIFE,
  SECONDS_OF_ENERGY_DECAY,
  SHARE_OF_WHITE_IN_GLINT,
  SIZE_OF_WAVE_CELL,
  STARTING_ANGLE_OF_LIGHT,
  STRENGTH_OF_DROP,
  TEAL_BLUE,
  TEAL_GREEN,
  TEAL_RED,
  TURN_OF_LIGHT_PER_SECOND,
  WAVE_STEPS_PER_FRAME,
} from '@/00_shared/02_constants/water.ts';
import { makeFish, scareFish, swimFish } from '@/00_shared/03_functions_pure/fishOfWater.ts';
import { dropOnWaves, makeWaves, mixOfColors, propagateWaves } from '@/00_shared/03_functions_pure/waves.ts';

export interface ColorsOfWater {
  base: ChannelsOfColor;
  accent: ChannelsOfColor;
  highlight: ChannelsOfColor;
  water: ChannelsOfColor;
}

export function colorsOfWater(base: ChannelsOfColor, accent: ChannelsOfColor): ColorsOfWater {
  const white: ChannelsOfColor = { red: 255, green: 255, blue: 255 };
  const teal: ChannelsOfColor = { red: TEAL_RED, green: TEAL_GREEN, blue: TEAL_BLUE };
  return {
    base,
    accent,
    highlight: mixOfColors(accent, white, SHARE_OF_WHITE_IN_GLINT),
    water: mixOfColors(accent, teal, 0.5),
  };
}

export function makeFieldOfWater(width: number, height: number, random: () => number): FieldOfWater {
  const columns = Math.max(2, Math.round(width / SIZE_OF_WAVE_CELL));
  const rows = Math.max(2, Math.round(height / SIZE_OF_WAVE_CELL));
  const fish: Fish[] = [];
  for (let count = 0; count < COUNT_OF_FISH; count++) {
    fish.push(makeFish(width, height, random));
  }
  return {
    width,
    height,
    waves: makeWaves(columns, rows),
    fish,
    crumbs: [],
    angleOfLight: STARTING_ANGLE_OF_LIGHT,
    secondsOfShimmer: 0,
    energyOfRipples: 0,
  };
}

export function tapWater(field: FieldOfWater, x: number, y: number): FieldOfWater {
  const column = Math.round(x / (field.width / field.waves.columns));
  const row = Math.round(y / (field.height / field.waves.rows));
  const fish: Fish[] = [];
  for (const oneFish of field.fish) {
    fish.push(scareFish(oneFish, x, y));
  }
  return {
    ...field,
    waves: dropOnWaves(field.waves, column, row, STRENGTH_OF_DROP),
    fish,
    crumbs: [...field.crumbs, { x, y, seconds: 0 }],
    energyOfRipples: Math.min(MAXIMUM_ENERGY, field.energyOfRipples + ENERGY_PER_TAP),
  };
}

export function stepFieldOfWater(field: FieldOfWater, seconds: number): FieldOfWater {
  let waves = field.waves;
  for (let step = 0; step < WAVE_STEPS_PER_FRAME; step++) {
    waves = propagateWaves(waves);
  }

  let crumbs: Crumb[] = [];
  for (const crumb of field.crumbs) {
    if (crumb.seconds + seconds < SECONDS_OF_CRUMB_LIFE) crumbs.push({ ...crumb, seconds: crumb.seconds + seconds });
  }
  const fish: Fish[] = [];
  for (const oneFish of field.fish) {
    const swum = swimFish(oneFish, crumbs, seconds, field.width, field.height);
    fish.push(swum.fish);
    crumbs = swum.crumbs;
  }

  return {
    ...field,
    waves,
    fish,
    crumbs,
    angleOfLight: field.angleOfLight + seconds * TURN_OF_LIGHT_PER_SECOND,
    secondsOfShimmer: field.secondsOfShimmer + seconds,
    energyOfRipples: field.energyOfRipples * Math.exp(-seconds / SECONDS_OF_ENERGY_DECAY),
  };
}
