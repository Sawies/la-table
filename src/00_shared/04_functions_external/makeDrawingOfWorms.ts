import type { DrawingOfCanvas } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { Apple, FieldOfWorms, Worm } from '@/00_shared/01_types/fieldOfWorms.ts';
import { SECONDS_PER_FRAME } from '@/00_shared/02_constants/canvas.ts';
import {
  COLOR_OF_GREEN_APPLE,
  COLOR_OF_HEAD_OUTLINE,
  COLOR_OF_RED_APPLE,
  COLORS_OF_WORMS,
  GROWTH_OF_BOUNCE_ON_RED,
  MINIMUM_COLUMNS,
  MINIMUM_ROWS,
  OPACITY_OF_APPLE,
  SECONDS_BETWEEN_MOVES,
  SECONDS_OF_APPLE_FADE,
  SECONDS_OF_BOUNCE,
  SHRINK_OF_BOUNCE_ON_GREEN,
  SIZE_OF_CELL,
} from '@/00_shared/02_constants/worms.ts';
import { addAppleAt, makeFieldOfWorms, stepFieldOfWorms } from '@/00_shared/03_functions_pure/worms.ts';
import { readColorOfPage } from '@/00_shared/04_functions_external/colorsOfPage.ts';

function colorOfApple(apple: Apple): string {
  const channels = apple.kind === 'green' ? COLOR_OF_GREEN_APPLE : COLOR_OF_RED_APPLE;
  const opacity = OPACITY_OF_APPLE * Math.min(1, apple.secondsLeft / SECONDS_OF_APPLE_FADE);
  return 'rgba(' + channels + ', ' + opacity + ')';
}

function scaleOfBounce(worm: Worm): number {
  if (worm.kindOfBounce === null) return 1;
  const wave = Math.sin((worm.secondsOfBounce / SECONDS_OF_BOUNCE) * Math.PI);
  if (worm.kindOfBounce === 'green') return 1 - wave * SHRINK_OF_BOUNCE_ON_GREEN;
  return 1 + wave * GROWTH_OF_BOUNCE_ON_RED;
}

function colorOfHead(worm: Worm): string {
  if (worm.kindOfBounce === null) return COLORS_OF_WORMS[worm.indexOfColor].head;
  const channels = worm.kindOfBounce === 'green' ? COLOR_OF_GREEN_APPLE : COLOR_OF_RED_APPLE;
  return 'rgba(' + channels + ', 0.5)';
}

function drawWorm(context: CanvasRenderingContext2D, worm: Worm, progress: number): void {
  const colors = COLORS_OF_WORMS[worm.indexOfColor];
  const baseSize = SIZE_OF_CELL - 2;
  for (let position = 0; position < worm.body.length; position++) {
    const segment = worm.body[position];
    let stepX = segment.x - segment.previousX;
    let stepY = segment.y - segment.previousY;
    if (Math.abs(stepX) > 1) stepX = 0;
    if (Math.abs(stepY) > 1) stepY = 0;
    const x = segment.previousX + stepX * progress;
    const y = segment.previousY + stepY * progress;
    const isHead = position === 0;
    const size = isHead ? baseSize * scaleOfBounce(worm) : baseSize;
    const offset = (baseSize - size) / 2;
    const left = x * SIZE_OF_CELL + 1 + offset;
    const top = y * SIZE_OF_CELL + 1 + offset;
    context.fillStyle = isHead ? colorOfHead(worm) : colors.body;
    context.fillRect(left, top, size, size);
    if (isHead) {
      context.strokeStyle = COLOR_OF_HEAD_OUTLINE;
      context.lineWidth = 1;
      context.strokeRect(left, top, size, size);
    }
  }
}

function drawField(
  context: CanvasRenderingContext2D,
  field: FieldOfWorms,
  width: number,
  height: number,
  colorOfPage: string
): void {
  context.globalAlpha = 1;
  context.fillStyle = colorOfPage;
  context.fillRect(0, 0, width, height);
  for (const apple of field.apples) {
    context.fillStyle = colorOfApple(apple);
    context.fillRect(apple.x * SIZE_OF_CELL + 2, apple.y * SIZE_OF_CELL + 2, SIZE_OF_CELL - 4, SIZE_OF_CELL - 4);
  }
  const progress = Math.min(1, field.secondsSinceMove / SECONDS_BETWEEN_MOVES);
  for (const worm of field.worms) {
    drawWorm(context, worm, progress);
  }
}

export function makeDrawingOfWorms(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  random: () => number
): DrawingOfCanvas {
  const columns = Math.max(MINIMUM_COLUMNS, Math.floor(width / SIZE_OF_CELL));
  const rows = Math.max(MINIMUM_ROWS, Math.floor(height / SIZE_OF_CELL));
  const colorOfPage = readColorOfPage('--color-layer-0');
  let field = makeFieldOfWorms(columns, rows, random);

  return {
    drawFrame: () => {
      field = stepFieldOfWorms(field, SECONDS_PER_FRAME, random);
      drawField(context, field, width, height, colorOfPage);
    },
    tap: (x, y) => {
      field = addAppleAt(field, Math.floor(x / SIZE_OF_CELL), Math.floor(y / SIZE_OF_CELL));
    },
  };
}
