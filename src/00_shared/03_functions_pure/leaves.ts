import type { FieldOfLeaves, Leaf } from '@/00_shared/01_types/fieldOfLeaves.ts';
import {
  COUNT_OF_LEAVES,
  EASE_OF_DRIFT,
  EASE_OF_FALL,
  EASE_OF_SPIN,
  GROWTH_OF_PILE_PER_SIZE,
  MARGIN_OF_WRAP,
  MAXIMUM_HEIGHT_OF_PILE,
  OVERSHOOT_OF_LANDING,
  RADIUS_OF_SCATTER,
  SECONDS_OF_LANDING,
  SHARE_OF_FLUTTER,
  SHARE_OF_SIZE_AT_REST,
  WIDTH_OF_COLUMN,
} from '@/00_shared/02_constants/leaves.ts';

export function zigzag(position: number): number {
  const fraction = position - Math.floor(position);
  return fraction < 0.5 ? fraction * 4 - 1 : 3 - fraction * 4;
}

export function easeOutBack(progress: number): number {
  const overshoot = OVERSHOOT_OF_LANDING;
  return 1 + (overshoot + 1) * Math.pow(progress - 1, 3) + overshoot * Math.pow(progress - 1, 2);
}

function makeLeaf(width: number, random: () => number): Leaf {
  return {
    x: random() * width,
    y: -20 - random() * 400,
    velocityX: 0,
    velocityY: 0,
    terminalSpeed: 34 + random() * 26,
    size: 8 + random() * 12,
    zigzagPhase: random(),
    zigzagFrequency: 0.16 + random() * 0.12,
    zigzagAmplitude: 20 + random() * 28,
    flutterPhase: random() * Math.PI * 2,
    flutterSpeed: 2 + random() * 2,
    angle: random() * Math.PI * 2,
    spin: (random() - 0.5) * 2,
    hue: 85 + random() * 55,
    isLanded: false,
    secondsSinceLanding: 0,
    landedFromX: 0,
    landedFromY: 0,
    landedFromAngle: 0,
    restX: 0,
    restY: 0,
  };
}

function countOfColumns(width: number): number {
  return Math.max(1, Math.ceil(width / WIDTH_OF_COLUMN));
}

function indexOfColumn(x: number, count: number): number {
  return Math.min(count - 1, Math.max(0, Math.floor(x / WIDTH_OF_COLUMN)));
}

export function makeFieldOfLeaves(width: number, height: number, random: () => number): FieldOfLeaves {
  const leaves: Leaf[] = [];
  for (let count = 0; count < COUNT_OF_LEAVES; count++) {
    const leaf = makeLeaf(width, random);
    leaves.push({ ...leaf, y: random() * height - height });
  }
  return { width, height, seconds: 0, leaves, heightsOfPiles: Array<number>(countOfColumns(width)).fill(0) };
}

function leafLanded(leaf: Leaf, seconds: number): Leaf {
  const progress = Math.min(1, (leaf.secondsSinceLanding + seconds) / SECONDS_OF_LANDING);
  const ease = easeOutBack(progress);
  return {
    ...leaf,
    secondsSinceLanding: leaf.secondsSinceLanding + seconds,
    x: leaf.restX,
    y: leaf.landedFromY + (leaf.restY - leaf.landedFromY) * ease,
    angle: leaf.landedFromAngle * (1 - Math.min(1, progress * 1.4)),
  };
}

function leafFalling(leaf: Leaf, field: FieldOfLeaves, heightsOfPiles: number[], seconds: number): Leaf {
  const easeOfFall = Math.min(1, seconds * EASE_OF_FALL);
  const easeOfDrift = Math.min(1, seconds * EASE_OF_DRIFT);
  const velocityY = leaf.velocityY + (leaf.terminalSpeed - leaf.velocityY) * easeOfFall;
  const flutter =
    Math.sin(field.seconds * leaf.flutterSpeed + leaf.flutterPhase) * leaf.terminalSpeed * SHARE_OF_FLUTTER;
  const drift = zigzag(field.seconds * leaf.zigzagFrequency + leaf.zigzagPhase) * leaf.zigzagAmplitude;
  const velocityX = leaf.velocityX + (drift - leaf.velocityX) * easeOfDrift;
  let x = leaf.x + velocityX * seconds;
  const y = leaf.y + (velocityY + flutter) * seconds;
  const angle = leaf.angle + leaf.spin * seconds;
  const spin = leaf.spin - leaf.spin * EASE_OF_SPIN * seconds;
  if (x < -MARGIN_OF_WRAP) x = field.width + MARGIN_OF_WRAP;
  else if (x > field.width + MARGIN_OF_WRAP) x = -MARGIN_OF_WRAP;

  const moved = { ...leaf, x, y, velocityX, velocityY, angle, spin };
  const column = indexOfColumn(x, heightsOfPiles.length);
  const restY =
    field.height - Math.min(heightsOfPiles[column], MAXIMUM_HEIGHT_OF_PILE) - leaf.size * SHARE_OF_SIZE_AT_REST;
  if (y < restY || velocityY < 0) return moved;
  heightsOfPiles[column] = Math.min(
    heightsOfPiles[column] + leaf.size * GROWTH_OF_PILE_PER_SIZE,
    MAXIMUM_HEIGHT_OF_PILE
  );
  return {
    ...moved,
    isLanded: true,
    secondsSinceLanding: 0,
    landedFromX: x,
    landedFromY: y,
    landedFromAngle: angle,
    restX: x,
    restY,
  };
}

export function stepFieldOfLeaves(field: FieldOfLeaves, seconds: number): FieldOfLeaves {
  const heightsOfPiles = [...field.heightsOfPiles];
  const leaves: Leaf[] = [];
  for (const leaf of field.leaves) {
    leaves.push(leaf.isLanded ? leafLanded(leaf, seconds) : leafFalling(leaf, field, heightsOfPiles, seconds));
  }
  return { ...field, seconds: field.seconds + seconds, leaves, heightsOfPiles };
}

export function scatterLeavesAt(field: FieldOfLeaves, x: number, y: number, random: () => number): FieldOfLeaves {
  const heightsOfPiles = [...field.heightsOfPiles];
  const leaves: Leaf[] = [];
  for (const leaf of field.leaves) {
    const differenceX = leaf.x - x;
    const differenceY = leaf.y - y;
    const distance = Math.hypot(differenceX, differenceY);
    if (distance > RADIUS_OF_SCATTER) {
      leaves.push(leaf);
      continue;
    }
    if (leaf.isLanded) {
      const column = indexOfColumn(leaf.x, heightsOfPiles.length);
      heightsOfPiles[column] = Math.max(0, heightsOfPiles[column] - leaf.size * GROWTH_OF_PILE_PER_SIZE);
    }
    const force = (1 - distance / RADIUS_OF_SCATTER) * (320 + random() * 180);
    const direction = Math.atan2(differenceY, differenceX);
    leaves.push({
      ...leaf,
      isLanded: false,
      velocityX: Math.cos(direction) * force + (random() - 0.5) * 60,
      velocityY: -Math.abs(Math.sin(direction) * force) - 180 - random() * 120,
      spin: (random() - 0.5) * 6,
    });
  }
  return { ...field, leaves, heightsOfPiles };
}
