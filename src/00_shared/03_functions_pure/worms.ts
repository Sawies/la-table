import type { Apple, FieldOfWorms, KindOfApple, Segment, Worm } from '@/00_shared/01_types/fieldOfWorms.ts';
import {
  CHANCE_OF_GREEN_APPLE,
  CHANCE_TO_AIM_AT_APPLE,
  COUNT_OF_WORMS,
  MINIMUM_SECONDS_BEFORE_APPLE,
  MINIMUM_STEPS_BEFORE_TURN,
  RANGE_OF_SECONDS_BEFORE_APPLE,
  RANGE_OF_STEPS_BEFORE_TURN,
  SECONDS_BETWEEN_MOVES,
  SECONDS_OF_APPLE_LIFE,
  SECONDS_OF_BOUNCE,
} from '@/00_shared/02_constants/worms.ts';

interface Direction {
  x: number;
  y: number;
}

interface MovedWorm {
  worm: Worm;
  eatenApple: Apple | null;
}

const DIRECTIONS: Direction[] = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];

function stepsBeforeTurn(random: () => number): number {
  return MINIMUM_STEPS_BEFORE_TURN + Math.floor(random() * RANGE_OF_STEPS_BEFORE_TURN);
}

function segmentAt(x: number, y: number): Segment {
  return { x, y, previousX: x, previousY: y };
}

function isCellTaken(field: FieldOfWorms, x: number, y: number): boolean {
  for (const worm of field.worms) {
    for (const segment of worm.body) {
      if (segment.x === x && segment.y === y) return true;
    }
  }
  for (const apple of field.apples) {
    if (apple.x === x && apple.y === y) return true;
  }
  return false;
}

function nearestApple(head: Segment, apples: Apple[]): Apple | null {
  let nearest: Apple | null = null;
  let nearestDistance = Infinity;
  for (const apple of apples) {
    const distance = Math.abs(apple.x - head.x) + Math.abs(apple.y - head.y);
    if (distance < nearestDistance) {
      nearest = apple;
      nearestDistance = distance;
    }
  }
  return nearest;
}

function directionToward(head: Segment, apple: Apple): Direction | null {
  if (apple.x > head.x) return { x: 1, y: 0 };
  if (apple.x < head.x) return { x: -1, y: 0 };
  if (apple.y > head.y) return { x: 0, y: 1 };
  if (apple.y < head.y) return { x: 0, y: -1 };
  return null;
}

function directionAfterTurn(worm: Worm, target: Apple | null, random: () => number): Direction {
  let direction = DIRECTIONS[Math.floor(random() * DIRECTIONS.length)];
  if (target !== null && random() < CHANCE_TO_AIM_AT_APPLE) {
    direction = directionToward(worm.body[0], target) ?? direction;
  }
  const isTurningBack = worm.directionX === -direction.x && worm.directionY === -direction.y;
  if (isTurningBack) return { x: worm.directionX, y: worm.directionY };
  return direction;
}

function lengthAfterEating(length: number, eatenApple: Apple | null): number {
  if (eatenApple === null) return length;
  if (eatenApple.kind === 'red') return length + 1;
  return Math.max(1, length - 1);
}

function bodyAfterMove(oldBody: Segment[], headX: number, headY: number, newLength: number): Segment[] {
  const newBody: Segment[] = [{ x: headX, y: headY, previousX: oldBody[0].x, previousY: oldBody[0].y }];
  for (let position = 1; position < newLength; position++) {
    const source = oldBody[position - 1];
    const current = position < oldBody.length ? oldBody[position] : oldBody[oldBody.length - 1];
    newBody.push({ x: source.x, y: source.y, previousX: current.x, previousY: current.y });
  }
  return newBody;
}

function moveWorm(worm: Worm, apples: Apple[], columns: number, rows: number, random: () => number): MovedWorm {
  const target = nearestApple(worm.body[0], apples);
  let direction: Direction = { x: worm.directionX, y: worm.directionY };
  let stepsLeft = worm.stepsBeforeTurn - 1;
  if (stepsLeft <= 0 || target !== null) {
    direction = directionAfterTurn(worm, target, random);
    stepsLeft = stepsBeforeTurn(random);
  }

  const head = worm.body[0];
  const headX = (head.x + direction.x + columns) % columns;
  const headY = (head.y + direction.y + rows) % rows;
  let eatenApple: Apple | null = null;
  for (const apple of apples) {
    if (apple.x === headX && apple.y === headY) eatenApple = apple;
  }

  const newLength = lengthAfterEating(worm.body.length, eatenApple);
  const movedWorm: Worm = {
    ...worm,
    body: bodyAfterMove(worm.body, headX, headY, newLength),
    directionX: direction.x,
    directionY: direction.y,
    stepsBeforeTurn: stepsLeft,
    kindOfBounce: eatenApple === null ? worm.kindOfBounce : eatenApple.kind,
    secondsOfBounce: eatenApple === null ? worm.secondsOfBounce : 0,
  };
  return { worm: movedWorm, eatenApple };
}

function makeWorm(columns: number, rows: number, indexOfColor: number, random: () => number): Worm {
  const x = Math.floor(random() * columns);
  const y = Math.floor(random() * rows);
  return {
    body: [segmentAt(x, y), segmentAt(x - 1, y), segmentAt(x - 2, y)],
    directionX: 1,
    directionY: 0,
    stepsBeforeTurn: stepsBeforeTurn(random),
    indexOfColor,
    kindOfBounce: null,
    secondsOfBounce: 0,
  };
}

function secondsBeforeApple(random: () => number): number {
  return MINIMUM_SECONDS_BEFORE_APPLE + random() * RANGE_OF_SECONDS_BEFORE_APPLE;
}

export function makeFieldOfWorms(columns: number, rows: number, random: () => number): FieldOfWorms {
  const worms: Worm[] = [];
  for (let indexOfColor = 0; indexOfColor < COUNT_OF_WORMS; indexOfColor++) {
    worms.push(makeWorm(columns, rows, indexOfColor, random));
  }
  return { columns, rows, worms, apples: [], secondsSinceMove: 0, secondsBeforeNextApple: secondsBeforeApple(random) };
}

export function addAppleAt(field: FieldOfWorms, x: number, y: number): FieldOfWorms {
  const isInside = x >= 0 && x < field.columns && y >= 0 && y < field.rows;
  if (!isInside || isCellTaken(field, x, y)) return field;
  const apple: Apple = { x, y, secondsLeft: SECONDS_OF_APPLE_LIFE, kind: 'red' };
  return { ...field, apples: [...field.apples, apple] };
}

function fieldWithAppleGrown(field: FieldOfWorms, random: () => number): FieldOfWorms {
  const x = Math.floor(random() * field.columns);
  const y = Math.floor(random() * field.rows);
  const kind: KindOfApple = random() < CHANCE_OF_GREEN_APPLE ? 'green' : 'red';
  const apples = isCellTaken(field, x, y)
    ? field.apples
    : [...field.apples, { x, y, secondsLeft: SECONDS_OF_APPLE_LIFE, kind }];
  return { ...field, apples, secondsBeforeNextApple: secondsBeforeApple(random) };
}

function fieldWithWormsMoved(field: FieldOfWorms, random: () => number): FieldOfWorms {
  let apples = field.apples;
  const worms: Worm[] = [];
  for (const worm of field.worms) {
    const moved = moveWorm(worm, apples, field.columns, field.rows, random);
    worms.push(moved.worm);
    if (moved.eatenApple !== null) apples = apples.filter((apple) => apple !== moved.eatenApple);
  }
  return { ...field, worms, apples, secondsSinceMove: 0 };
}

export function stepFieldOfWorms(field: FieldOfWorms, seconds: number, random: () => number): FieldOfWorms {
  let result: FieldOfWorms = { ...field, secondsBeforeNextApple: field.secondsBeforeNextApple - seconds };
  if (result.secondsBeforeNextApple <= 0) result = fieldWithAppleGrown(result, random);

  const livingApples: Apple[] = [];
  for (const apple of result.apples) {
    if (apple.secondsLeft - seconds > 0) livingApples.push({ ...apple, secondsLeft: apple.secondsLeft - seconds });
  }
  const worms: Worm[] = [];
  for (const worm of result.worms) {
    const isBouncing = worm.kindOfBounce !== null && worm.secondsOfBounce < SECONDS_OF_BOUNCE;
    worms.push({
      ...worm,
      kindOfBounce: isBouncing ? worm.kindOfBounce : null,
      secondsOfBounce: worm.secondsOfBounce + seconds,
    });
  }
  result = { ...result, apples: livingApples, worms, secondsSinceMove: result.secondsSinceMove + seconds };

  if (result.secondsSinceMove >= SECONDS_BETWEEN_MOVES) result = fieldWithWormsMoved(result, random);
  return result;
}
