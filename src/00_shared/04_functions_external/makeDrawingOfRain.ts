import type { DrawingOfCanvas } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { Bolt, Drop, FieldOfRain } from '@/00_shared/01_types/fieldOfRain.ts';
import type { Point } from '@/00_shared/01_types/point.ts';
import { SECONDS_PER_FRAME } from '@/00_shared/02_constants/canvas.ts';
import {
  BLUR_OF_BOLT_GLOW,
  COLOR_OF_BOLT_GLOW,
  HSL_OF_DROP,
  LENGTH_OF_WIND_SLANT,
  OPACITY_OF_FLASH,
  CHANNELS_OF_BOLT,
  CHANNELS_OF_FLASH,
  SECONDS_OF_BOLT,
  SECONDS_OF_FLASH,
  SHARE_OF_BOLT_AT_FULL_LIGHT,
  SPEED_OF_WIND,
} from '@/00_shared/02_constants/rain.ts';
import { addLightningAt, makeFieldOfRain, stepFieldOfRain } from '@/00_shared/03_functions_pure/rain.ts';
import { readColorOfPage } from '@/00_shared/04_functions_external/colorsOfPage.ts';

function drawDrop(context: CanvasRenderingContext2D, drop: Drop): void {
  context.strokeStyle = 'hsla(' + HSL_OF_DROP + ', ' + drop.opacity + ')';
  context.lineWidth = 1;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(drop.x, drop.y);
  context.lineTo(drop.x - SPEED_OF_WIND * (drop.length / LENGTH_OF_WIND_SLANT), drop.y + drop.length);
  context.stroke();
}

function strokePath(context: CanvasRenderingContext2D, points: Point[], opacity: number, lineWidth: number): void {
  context.beginPath();
  context.moveTo(points[0].x, points[0].y);
  for (const point of points) {
    context.lineTo(point.x, point.y);
  }
  context.strokeStyle = 'rgba(' + CHANNELS_OF_BOLT + ', ' + opacity + ')';
  context.lineWidth = lineWidth;
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.stroke();
}

function opacityOfBolt(bolt: Bolt): number {
  const progress = bolt.seconds / SECONDS_OF_BOLT;
  if (progress < SHARE_OF_BOLT_AT_FULL_LIGHT) return 1;
  return Math.max(0, 1 - (progress - SHARE_OF_BOLT_AT_FULL_LIGHT) / (1 - SHARE_OF_BOLT_AT_FULL_LIGHT));
}

function drawBolt(context: CanvasRenderingContext2D, bolt: Bolt): void {
  const opacity = opacityOfBolt(bolt);
  context.save();
  context.shadowColor = COLOR_OF_BOLT_GLOW;
  context.shadowBlur = BLUR_OF_BOLT_GLOW;
  strokePath(context, bolt.main, opacity * 0.9, 2);
  for (const branch of bolt.branches) {
    strokePath(context, branch, opacity * 0.55, 1.2);
  }
  context.restore();
}

function drawField(
  context: CanvasRenderingContext2D,
  field: FieldOfRain,
  colorOfPage: string,
  width: number,
  height: number
): void {
  context.globalAlpha = 1;
  context.fillStyle = colorOfPage;
  context.fillRect(0, 0, width, height);
  for (const drop of field.drops) {
    drawDrop(context, drop);
  }
  for (const bolt of field.bolts) {
    drawBolt(context, bolt);
  }
  for (const flash of field.flashes) {
    const remaining = 1 - flash.seconds / SECONDS_OF_FLASH;
    context.fillStyle = 'rgba(' + CHANNELS_OF_FLASH + ', ' + remaining * remaining * OPACITY_OF_FLASH + ')';
    context.fillRect(0, 0, width, height);
  }
}

export function makeDrawingOfRain(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  random: () => number
): DrawingOfCanvas {
  const colorOfPage = readColorOfPage('--color-layer-0');
  let field = makeFieldOfRain(width, height, random);

  return {
    drawFrame: () => {
      field = stepFieldOfRain(field, SECONDS_PER_FRAME, random);
      drawField(context, field, colorOfPage, width, height);
    },
    tap: (x, y) => {
      field = addLightningAt(field, x, y, random);
    },
  };
}
