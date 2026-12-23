import type { ShapeOfFlag } from '@/01_game_flags/01_types/shapeOfFlag.ts';
import { COLORS_OF_FLAGS } from '@/01_game_flags/02_constants/colorsOfFlags.ts';
import { HEIGHT_OF_FLAG, WIDTH_OF_FLAG } from '@/01_game_flags/02_constants/sizeOfFlag.ts';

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

function pointsOfStar(
  x: number,
  y: number,
  radius: number,
  countOfPoints = COUNT_OF_STAR_POINTS,
  ratioInside = RATIO_OF_STAR_INSIDE
): string {
  const points: string[] = [];
  for (let corner = 0; corner < countOfPoints * 2; corner++) {
    const isOutside = corner % 2 === 0;
    const distance = isOutside ? radius : radius * ratioInside;
    const angle = -Math.PI / 2 + (corner * Math.PI) / countOfPoints;
    points.push((x + Math.cos(angle) * distance).toFixed(2) + ',' + (y + Math.sin(angle) * distance).toFixed(2));
  }
  return points.join(' ');
}

function gridOfStars(color: string, numbers: number[]): ShapeOfFlag[] {
  const [x, y, radius, columns, rows, stepOfColumns, stepOfRows] = numbers;
  const stars: ShapeOfFlag[] = [];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const points = pointsOfStar(x + column * stepOfColumns, y + row * stepOfRows, radius);
      stars.push({ kind: 'polygon', color, points });
    }
  }
  return stars;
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
  if (kind === 's' && (numbers.length === 3 || numbers.length === 5)) {
    const [x, y, radius, countOfPoints, ratioInside] = numbers;
    return [{ kind: 'polygon', color, points: pointsOfStar(x, y, radius, countOfPoints, ratioInside) }];
  }
  if (kind === 'g' && numbers.length === 7) return gridOfStars(color, numbers);
  if (kind === 'd') {
    const [, x = 0, y = 0, scale = 1] = numbers;
    return [{ kind: 'path', color, path: parts[2] ?? '', x, y, scale }];
  }
  if (kind === 'l') return [{ kind: 'line', color, width: numbers[0], path: parts[3] ?? '' }];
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
