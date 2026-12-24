import type { BodyOfSpace, FieldOfSpace } from '@/00_shared/01_types/fieldOfSpace.ts';
import type { Point } from '@/00_shared/01_types/point.ts';
import {
  COUNT_OF_BODIES,
  DISTANCE_OF_STAR_REPULSION,
  GRAVITY,
  MASS_OF_STAR,
  MAXIMUM_ACCELERATION,
  MAXIMUM_KICK,
  MAXIMUM_LENGTH_OF_TRAIL,
  MAXIMUM_SPEED,
  MINIMUM_DISTANCE_OF_ORBIT,
  MINIMUM_KICK,
  PADDING_OF_REPULSION,
  PULL_BACK_LINEAR,
  PULL_BACK_QUADRATIC,
  RATE_OF_STAR_FOLLOW,
  CHANNELS_OF_BODIES,
  SHARE_OF_SCREEN_FOR_ORBIT,
  SOFTENING_OF_BODIES,
  SOFTENING_OF_STAR,
  STEPS_PER_FRAME,
  STRENGTH_OF_BODY_REPULSION,
  STRENGTH_OF_STAR_REPULSION,
} from '@/00_shared/02_constants/space.ts';

export function maximumOrbitOf(field: FieldOfSpace): number {
  return Math.min(field.width, field.height) * SHARE_OF_SCREEN_FOR_ORBIT;
}

export function makeFieldOfSpace(width: number, height: number, random: () => number): FieldOfSpace {
  const star = { x: width / 2, y: height / 2 };
  const maximumOrbit = Math.min(width, height) * SHARE_OF_SCREEN_FOR_ORBIT;
  const bodies: BodyOfSpace[] = [];
  for (let position = 0; position < COUNT_OF_BODIES; position++) {
    const share = (position + 1) / COUNT_OF_BODIES;
    const distance = MINIMUM_DISTANCE_OF_ORBIT + (maximumOrbit - MINIMUM_DISTANCE_OF_ORBIT) * share;
    const angle = random() * Math.PI * 2;
    const mass = 12 + random() * 22;
    const speed = Math.sqrt((GRAVITY * MASS_OF_STAR) / distance);
    bodies.push({
      x: star.x + Math.cos(angle) * distance,
      y: star.y + Math.sin(angle) * distance,
      velocityX: -Math.sin(angle) * speed,
      velocityY: Math.cos(angle) * speed,
      mass,
      radius: 2.5 + mass * 0.11,
      channels: CHANNELS_OF_BODIES[position % CHANNELS_OF_BODIES.length],
      trail: [],
    });
  }
  return { width, height, seconds: 0, star, target: star, bodies };
}

function forceOfStarOn(body: BodyOfSpace, star: Point, distance: number): Point {
  const directionX = (star.x - body.x) / distance;
  const directionY = (star.y - body.y) / distance;
  if (distance < DISTANCE_OF_STAR_REPULSION) {
    const repulsion = (1 - distance / DISTANCE_OF_STAR_REPULSION) * STRENGTH_OF_STAR_REPULSION;
    return { x: -directionX * repulsion, y: -directionY * repulsion };
  }
  const pull = (GRAVITY * MASS_OF_STAR * body.mass) / (distance * distance + SOFTENING_OF_STAR * SOFTENING_OF_STAR);
  return { x: directionX * pull, y: directionY * pull };
}

function forceOfOtherOn(body: BodyOfSpace, other: BodyOfSpace): Point {
  const differenceX = other.x - body.x;
  const differenceY = other.y - body.y;
  const distance = Math.hypot(differenceX, differenceY) + 0.0001;
  const minimumSeparation = body.radius + other.radius + PADDING_OF_REPULSION;
  if (distance < minimumSeparation) {
    const repulsion = (1 - distance / minimumSeparation) * STRENGTH_OF_BODY_REPULSION;
    return { x: -(differenceX / distance) * repulsion, y: -(differenceY / distance) * repulsion };
  }
  const pull = (GRAVITY * other.mass * body.mass) / (distance * distance + SOFTENING_OF_BODIES * SOFTENING_OF_BODIES);
  return { x: (differenceX / distance) * pull, y: (differenceY / distance) * pull };
}

function forceOfOrbitLimitOn(body: BodyOfSpace, star: Point, distance: number, maximumOrbit: number): Point {
  if (distance <= maximumOrbit) return { x: 0, y: 0 };
  const excess = distance - maximumOrbit;
  const pull = excess * PULL_BACK_LINEAR + excess * excess * PULL_BACK_QUADRATIC;
  return { x: ((star.x - body.x) / distance) * pull, y: ((star.y - body.y) / distance) * pull };
}

function bodyWithNewVelocity(
  body: BodyOfSpace,
  bodies: BodyOfSpace[],
  star: Point,
  maximumOrbit: number,
  seconds: number
): BodyOfSpace {
  const distanceToStar = Math.hypot(star.x - body.x, star.y - body.y) + 0.0001;
  const forces = [
    forceOfStarOn(body, star, distanceToStar),
    forceOfOrbitLimitOn(body, star, distanceToStar, maximumOrbit),
  ];
  for (const other of bodies) {
    if (other !== body) forces.push(forceOfOtherOn(body, other));
  }
  let accelerationX = 0;
  let accelerationY = 0;
  for (const force of forces) {
    accelerationX += force.x / body.mass;
    accelerationY += force.y / body.mass;
  }
  const acceleration = Math.hypot(accelerationX, accelerationY);
  if (acceleration > MAXIMUM_ACCELERATION) {
    accelerationX = (accelerationX / acceleration) * MAXIMUM_ACCELERATION;
    accelerationY = (accelerationY / acceleration) * MAXIMUM_ACCELERATION;
  }
  let velocityX = body.velocityX + accelerationX * seconds;
  let velocityY = body.velocityY + accelerationY * seconds;
  const speed = Math.hypot(velocityX, velocityY);
  if (speed > MAXIMUM_SPEED) {
    velocityX = (velocityX / speed) * MAXIMUM_SPEED;
    velocityY = (velocityY / speed) * MAXIMUM_SPEED;
  }
  return { ...body, velocityX, velocityY };
}

function bodyAfterMove(body: BodyOfSpace, seconds: number): BodyOfSpace {
  const x = body.x + body.velocityX * seconds;
  const y = body.y + body.velocityY * seconds;
  const trail = [...body.trail, { x, y }];
  if (trail.length > MAXIMUM_LENGTH_OF_TRAIL) trail.shift();
  return { ...body, x, y, trail };
}

function stepFieldOnce(field: FieldOfSpace, seconds: number): FieldOfSpace {
  const rate = 1 - Math.pow(RATE_OF_STAR_FOLLOW, seconds);
  const star = {
    x: field.star.x + (field.target.x - field.star.x) * rate,
    y: field.star.y + (field.target.y - field.star.y) * rate,
  };
  const maximumOrbit = maximumOrbitOf(field);
  const bodies: BodyOfSpace[] = [];
  for (const body of field.bodies) {
    const fasterBody = bodyWithNewVelocity(body, field.bodies, star, maximumOrbit, seconds);
    bodies.push(bodyAfterMove(fasterBody, seconds));
  }
  return { ...field, seconds: field.seconds + seconds, star, bodies };
}

export function stepFieldOfSpace(field: FieldOfSpace, seconds: number): FieldOfSpace {
  let steppedField = field;
  for (let step = 0; step < STEPS_PER_FRAME; step++) {
    steppedField = stepFieldOnce(steppedField, seconds / STEPS_PER_FRAME);
  }
  return steppedField;
}

export function kickBodiesOfSpace(field: FieldOfSpace, random: () => number): FieldOfSpace {
  const bodies: BodyOfSpace[] = [];
  for (const body of field.bodies) {
    const angle = random() * Math.PI * 2;
    const strength = MINIMUM_KICK + random() * (MAXIMUM_KICK - MINIMUM_KICK);
    bodies.push({
      ...body,
      velocityX: body.velocityX + Math.cos(angle) * strength,
      velocityY: body.velocityY + Math.sin(angle) * strength,
    });
  }
  return { ...field, bodies };
}

export function moveStarOfSpaceTo(field: FieldOfSpace, x: number, y: number): FieldOfSpace {
  return { ...field, target: { x, y } };
}
