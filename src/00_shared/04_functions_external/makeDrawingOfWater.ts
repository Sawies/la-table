import type { DrawingOfCanvas } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { Crumb, FieldOfWater, Fish } from '@/00_shared/01_types/fieldOfWater.ts';
import { FRAMES_PER_SECOND, SECONDS_PER_FRAME } from '@/00_shared/02_constants/canvas.ts';
import {
  AMBIENT_KNEE,
  AMBIENT_MAXIMUM,
  AMBIENT_THRESHOLD,
  AMOUNT_OF_FISH_BOUNCE,
  COLOR_OF_FISH,
  DEPTH_AMOUNT,
  GLINT_KNEE,
  GLINT_MAXIMUM,
  GLINT_THRESHOLD,
  OPACITY_OF_CRUMB,
  RGB_OF_CRUMB,
  SECONDS_OF_CRUMB_LIFE,
  SECONDS_OF_FISH_BOUNCE,
  SHARE_OF_ACCENT_AT_REST,
  SHIMMER_AMOUNT,
  SIZE_OF_CRUMB,
} from '@/00_shared/02_constants/water.ts';
import {
  colorsOfWater,
  makeFieldOfWater,
  stepFieldOfWater,
  tapWater,
  type ColorsOfWater,
} from '@/00_shared/03_functions_pure/water.ts';
import { glintsOfWaves } from '@/00_shared/03_functions_pure/waves.ts';
import { readRgbOfPage } from '@/00_shared/04_functions_external/colorsOfPage.ts';

function softKnee(value: number, threshold: number, knee: number): number {
  const excess = Math.max(0, value - threshold);
  return excess / (excess + knee);
}

function paintWaves(image: ImageData, field: FieldOfWater, colors: ColorsOfWater): void {
  const { columns, rows, current } = field.waves;
  const glints = glintsOfWaves(field.waves, field.angleOfLight);
  const gain = Math.min(1, field.energyOfRipples);
  const { base, accent, highlight, water } = colors;
  const accentDeltaRed = accent.red - base.red;
  const accentDeltaGreen = accent.green - base.green;
  const accentDeltaBlue = accent.blue - base.blue;
  const waterDeltaRed = water.red - base.red;
  const waterDeltaGreen = water.green - base.green;
  const waterDeltaBlue = water.blue - base.blue;
  const highlightDeltaRed = highlight.red - base.red;
  const highlightDeltaGreen = highlight.green - base.green;
  const highlightDeltaBlue = highlight.blue - base.blue;
  const data = image.data;
  const shimmersOfColumns = new Float32Array(columns);
  for (let x = 0; x < columns; x++) {
    shimmersOfColumns[x] = Math.sin(x * 0.018 + field.secondsOfShimmer * 0.18);
  }
  for (let y = 0; y < rows; y++) {
    const depth = (y / rows) * DEPTH_AMOUNT;
    const brightness = 1 - depth;
    const shimmerY = Math.sin(y * 0.024 - field.secondsOfShimmer * 0.13 + 1.7);
    for (let x = 0; x < columns; x++) {
      const index = y * columns + x;
      const shimmer = (shimmersOfColumns[x] * shimmerY * 0.5 + 0.5) * SHIMMER_AMOUNT;
      const height = current[index];
      const rippleShare =
        height === 0 ? 0 : softKnee(Math.abs(height), AMBIENT_THRESHOLD, AMBIENT_KNEE) * Math.sign(height);
      const accentShare = SHARE_OF_ACCENT_AT_REST + rippleShare * AMBIENT_MAXIMUM * gain;
      const glintShare =
        glints[index] === 0 ? 0 : softKnee(glints[index], GLINT_THRESHOLD, GLINT_KNEE) * GLINT_MAXIMUM * gain;
      const start = index * 4;
      data[start] =
        (base.red + accentDeltaRed * accentShare + waterDeltaRed * shimmer + highlightDeltaRed * glintShare) *
        brightness;
      data[start + 1] =
        (base.green + accentDeltaGreen * accentShare + waterDeltaGreen * shimmer + highlightDeltaGreen * glintShare) *
        brightness;
      data[start + 2] =
        (base.blue + accentDeltaBlue * accentShare + waterDeltaBlue * shimmer + highlightDeltaBlue * glintShare) *
        brightness;
    }
  }
}

function drawFish(context: CanvasRenderingContext2D, fish: Fish): void {
  const isBouncing = fish.secondsSinceBounce < SECONDS_OF_FISH_BOUNCE;
  const bounce = isBouncing
    ? 1 + AMOUNT_OF_FISH_BOUNCE * Math.sin((fish.secondsSinceBounce / SECONDS_OF_FISH_BOUNCE) * Math.PI)
    : 1;
  context.save();
  context.translate(fish.x, fish.y);
  context.rotate(fish.angle);
  context.scale(fish.scale * bounce, fish.scale * bounce);
  context.fillStyle = COLOR_OF_FISH;
  context.beginPath();
  context.moveTo(8, 0);
  context.lineTo(0, 4);
  context.lineTo(-6, 0);
  context.lineTo(0, -4);
  context.closePath();
  context.fill();
  context.restore();
}

function drawCrumb(context: CanvasRenderingContext2D, crumb: Crumb): void {
  const life = 1 - crumb.seconds / SECONDS_OF_CRUMB_LIFE;
  const size = SIZE_OF_CRUMB * life;
  context.save();
  context.translate(crumb.x, crumb.y);
  context.rotate(Math.PI / 4);
  context.fillStyle = 'rgba(' + RGB_OF_CRUMB + ', ' + OPACITY_OF_CRUMB * life + ')';
  context.fillRect(-size / 2, -size / 2, size, size);
  context.restore();
}

export function makeDrawingOfWater(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  random: () => number
): DrawingOfCanvas {
  let field = makeFieldOfWater(width, height, random);
  const { columns, rows } = field.waves;
  const readColors = () => colorsOfWater(readRgbOfPage('--color-layer-0'), readRgbOfPage('--accent-color'));
  let colors = readColors();
  let framesBeforeReadingColors = FRAMES_PER_SECOND;

  const surface = document.createElement('canvas');
  surface.width = columns;
  surface.height = rows;
  const contextOfSurface = surface.getContext('2d');
  if (contextOfSurface === null) return { drawFrame: () => {}, tap: () => {} };
  const image = contextOfSurface.createImageData(columns, rows);
  for (let alpha = 3; alpha < image.data.length; alpha += 4) {
    image.data[alpha] = 255;
  }

  return {
    drawFrame: () => {
      framesBeforeReadingColors -= 1;
      if (framesBeforeReadingColors <= 0) {
        colors = readColors();
        framesBeforeReadingColors = FRAMES_PER_SECOND;
      }
      field = stepFieldOfWater(field, SECONDS_PER_FRAME);
      paintWaves(image, field, colors);
      contextOfSurface.putImageData(image, 0, 0);
      context.globalAlpha = 1;
      context.drawImage(surface, 0, 0, columns, rows, 0, 0, width, height);
      for (const crumb of field.crumbs) {
        drawCrumb(context, crumb);
      }
      for (const fish of field.fish) {
        drawFish(context, fish);
      }
    },
    tap: (x, y) => {
      field = tapWater(field, x, y);
    },
  };
}
