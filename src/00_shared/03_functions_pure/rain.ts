import type { Bolt, Drop, FieldOfRain } from '@/00_shared/01_types/fieldOfRain.ts';
import type { Point } from '@/00_shared/01_types/point.ts';
import {
  COUNT_OF_BOLT_SPLITS,
  COUNT_OF_DROPS,
  MARGIN_OF_DROPS,
  MAXIMUM_COUNT_OF_BOLTS,
  ROUGHNESS_OF_BOLT,
  ROUGHNESS_OF_BRANCH,
  SECONDS_OF_BOLT,
  SECONDS_OF_FLASH,
  SPEED_OF_WIND,
  WANDER_OF_BOLT_START,
} from '@/00_shared/02_constants/rain.ts';

function makeDrop(width: number, height: number, isAboveScreen: boolean, random: () => number): Drop {
  return {
    x: random() * (width + 2 * MARGIN_OF_DROPS) - MARGIN_OF_DROPS,
    y: isAboveScreen ? -random() * height : random() * height,
    length: 22 + random() * 26,
    speed: 200 + random() * 110,
    opacity: 0.1 + random() * 0.14,
  };
}

function splitPath(points: Point[], displacement: number, random: () => number): Point[] {
  const result: Point[] = [points[0]];
  for (let position = 0; position < points.length - 1; position++) {
    const start = points[position];
    const end = points[position + 1];
    result.push({
      x: (start.x + end.x) / 2 + (random() - 0.5) * displacement,
      y: (start.y + end.y) / 2 + (random() - 0.5) * displacement * 0.3,
    });
    result.push(end);
  }
  return result;
}

export function makeBoltPath(start: Point, end: Point, roughness: number, random: () => number): Point[] {
  let points: Point[] = [start, end];
  let displacement = Math.hypot(end.x - start.x, end.y - start.y) * ROUGHNESS_OF_BOLT * roughness;
  for (let split = 0; split < COUNT_OF_BOLT_SPLITS; split++) {
    points = splitPath(points, displacement, random);
    displacement /= 2;
  }
  return points;
}

function makeBolt(x: number, y: number, random: () => number): Bolt {
  const startX = x + (random() - 0.5) * WANDER_OF_BOLT_START;
  const main = makeBoltPath({ x: startX, y: -10 }, { x, y }, 1, random);
  const branches: Point[][] = [];
  const countOfBranches = 2 + Math.floor(random() * 2);
  for (let branch = 0; branch < countOfBranches; branch++) {
    const origin = main[Math.floor(main.length * (0.25 + random() * 0.4))];
    const angle = Math.PI / 2 + (random() - 0.5) * 1.1;
    const length = 50 + random() * 90;
    const end = { x: origin.x + Math.cos(angle) * length, y: origin.y + Math.sin(angle) * length };
    branches.push(makeBoltPath(origin, end, ROUGHNESS_OF_BRANCH, random));
  }
  return { main, branches, seconds: 0 };
}

export function makeFieldOfRain(width: number, height: number, random: () => number): FieldOfRain {
  const drops: Drop[] = [];
  for (let count = 0; count < COUNT_OF_DROPS; count++) {
    drops.push(makeDrop(width, height, true, random));
  }
  return { width, height, drops, bolts: [], flashes: [] };
}

export function addLightningAt(field: FieldOfRain, x: number, y: number, random: () => number): FieldOfRain {
  const bolts = [...field.bolts, makeBolt(x, y, random)];
  if (bolts.length > MAXIMUM_COUNT_OF_BOLTS) bolts.shift();
  return { ...field, bolts, flashes: [...field.flashes, { seconds: 0 }] };
}

function dropAfterFall(drop: Drop, field: FieldOfRain, seconds: number, random: () => number): Drop {
  const y = drop.y + drop.speed * seconds;
  let x = drop.x - SPEED_OF_WIND * seconds;
  if (y - drop.length > field.height) {
    const newDrop = makeDrop(field.width, field.height, false, random);
    return { ...newDrop, y: -newDrop.length };
  }
  if (x < -MARGIN_OF_DROPS) x = field.width + MARGIN_OF_DROPS;
  return { ...drop, x, y };
}

export function stepFieldOfRain(field: FieldOfRain, seconds: number, random: () => number): FieldOfRain {
  const drops: Drop[] = [];
  for (const drop of field.drops) {
    drops.push(dropAfterFall(drop, field, seconds, random));
  }
  const bolts: Bolt[] = [];
  for (const bolt of field.bolts) {
    if (bolt.seconds + seconds < SECONDS_OF_BOLT) bolts.push({ ...bolt, seconds: bolt.seconds + seconds });
  }
  const flashes: { seconds: number }[] = [];
  for (const flash of field.flashes) {
    if (flash.seconds + seconds < SECONDS_OF_FLASH) flashes.push({ seconds: flash.seconds + seconds });
  }
  return { ...field, drops, bolts, flashes };
}
