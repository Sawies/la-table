import type { ShapeOfFlag } from '@/01_game_flags/01_types/shapeOfFlag.ts';
import { COLORS_OF_FLAGS } from '@/01_game_flags/02_constants/colorsOfFlags.ts';

const WIDTH_OF_FLAG = 30;
const HEIGHT_OF_FLAG = 20;
const OVERLAP_OF_STRIPES = 0.05;
const COUNT_OF_STAR_POINTS = 5;
const RATIO_OF_STAR_INSIDE = 0.382;

function colorOfLetter(letter: string): string | null {
  return COLORS_OF_FLAGS[letter] ?? null;
}

function stripesOf(direction: string, letters: string): ShapeOfFlag[] | null {
  const stripes: ShapeOfFlag[] = [];
  const count = letters.length;
  for (let position = 0; position < count; position++) {
    const color = colorOfLetter(letters[position]);
    if (color === null) return null;
    if (direction === 'h') {
      const height = HEIGHT_OF_FLAG / count;
      stripes.push({
        kind: 'rectangle',
        color,
        x: 0,
        y: position * height,
        width: WIDTH_OF_FLAG,
        height: height + OVERLAP_OF_STRIPES,
      });
    } else {
      const width = WIDTH_OF_FLAG / count;
      stripes.push({
        kind: 'rectangle',
        color,
        x: position * width,
        y: 0,
        width: width + OVERLAP_OF_STRIPES,
        height: HEIGHT_OF_FLAG,
      });
    }
  }
  return stripes;
}

function pointsOfStar(x: number, y: number, radius: number): string {
  const points: string[] = [];
  for (let corner = 0; corner < COUNT_OF_STAR_POINTS * 2; corner++) {
    const isOutside = corner % 2 === 0;
    const distance = isOutside ? radius : radius * RATIO_OF_STAR_INSIDE;
    const angle = -Math.PI / 2 + (corner * Math.PI) / COUNT_OF_STAR_POINTS;
    points.push((x + Math.cos(angle) * distance).toFixed(2) + ',' + (y + Math.sin(angle) * distance).toFixed(2));
  }
  return points.join(' ');
}

function shapeOfToken(token: string): ShapeOfFlag[] | null {
  const parts = token.split(':');
  const kind = parts[0];
  if (kind === 'h' || kind === 'v') return stripesOf(kind, parts[1] ?? '');

  const color = colorOfLetter(parts[1] ?? '');
  if (color === null) return null;
  const numbers: number[] = [];
  for (const part of parts.slice(2)) {
    numbers.push(Number(part));
  }
  if (kind === 'p') return [{ kind: 'polygon', color, points: (parts[2] ?? '').replaceAll(';', ' ') }];
  if (kind === 'r' && numbers.length === 4) {
    return [{ kind: 'rectangle', color, x: numbers[0], y: numbers[1], width: numbers[2], height: numbers[3] }];
  }
  if (kind === 'c' && numbers.length === 3) {
    return [{ kind: 'circle', color, x: numbers[0], y: numbers[1], radius: numbers[2] }];
  }
  if (kind === 's' && numbers.length === 3) {
    return [{ kind: 'polygon', color, points: pointsOfStar(numbers[0], numbers[1], numbers[2]) }];
  }
  return null;
}

export function shapesOfFlag(specification: string): ShapeOfFlag[] | null {
  const shapes: ShapeOfFlag[] = [];
  for (const token of specification.split(' ')) {
    const shapesOfToken = shapeOfToken(token);
    if (shapesOfToken === null) return null;
    shapes.push(...shapesOfToken);
  }
  return shapes;
}
