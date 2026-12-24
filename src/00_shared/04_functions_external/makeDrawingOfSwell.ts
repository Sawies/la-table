import type { DrawingOfCanvas } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { FieldOfSwell, LayerOfSwell } from '@/00_shared/01_types/fieldOfSwell.ts';
import type { Point } from '@/00_shared/01_types/point.ts';
import type { ChannelsOfColor } from '@/00_shared/01_types/channelsOfColor.ts';
import { SECONDS_PER_FRAME } from '@/00_shared/02_constants/canvas.ts';
import { MARGIN_OF_SWELL, OPACITIES_OF_LAYERS, OPACITY_OF_GLOSS } from '@/00_shared/02_constants/swell.ts';
import {
  addRippleToSwellAt,
  makeFieldOfSwell,
  pointsOfLayerOfSwell,
  stepFieldOfSwell,
} from '@/00_shared/03_functions_pure/swell.ts';
import { readColorOfPage, readChannelsOfPage } from '@/00_shared/04_functions_external/colorsOfPage.ts';
import { makeReaderOfColorEverySecond } from '@/00_shared/04_functions_external/readerOfColorEverySecond.ts';

function colorOf(channels: ChannelsOfColor, opacity: number): string {
  return 'rgba(' + channels.red + ', ' + channels.green + ', ' + channels.blue + ', ' + opacity + ')';
}

function traceCurve(context: CanvasRenderingContext2D, points: Point[]): void {
  context.moveTo(points[0].x, points[0].y);
  for (let position = 1; position < points.length - 1; position++) {
    const point = points[position];
    const next = points[position + 1];
    context.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
  }
}

function drawLayer(
  context: CanvasRenderingContext2D,
  field: FieldOfSwell,
  layer: LayerOfSwell,
  colorOfFill: string,
  colorOfGloss: string
): void {
  const points = pointsOfLayerOfSwell(field, layer);
  const last = points[points.length - 1];
  context.beginPath();
  traceCurve(context, points);
  context.lineTo(last.x, last.y);
  context.lineTo(field.width + MARGIN_OF_SWELL, field.height + MARGIN_OF_SWELL);
  context.lineTo(-MARGIN_OF_SWELL, field.height + MARGIN_OF_SWELL);
  context.closePath();
  context.fillStyle = colorOfFill;
  context.fill();
  if (!layer.isGlossy) return;
  context.beginPath();
  traceCurve(context, points);
  context.strokeStyle = colorOfGloss;
  context.lineWidth = 1.5;
  context.stroke();
}

export function makeDrawingOfSwell(context: CanvasRenderingContext2D, width: number, height: number): DrawingOfCanvas {
  const colorOfPage = readColorOfPage('--color-layer-0');
  const readChannelsOfAccent = makeReaderOfColorEverySecond(() => readChannelsOfPage('--accent-color'));
  let field = makeFieldOfSwell(width, height);

  return {
    drawFrame: () => {
      const channelsOfAccent = readChannelsOfAccent();
      field = stepFieldOfSwell(field, SECONDS_PER_FRAME);
      context.globalAlpha = 1;
      context.fillStyle = colorOfPage;
      context.fillRect(0, 0, width, height);
      const colorOfGloss = colorOf(channelsOfAccent, OPACITY_OF_GLOSS);
      for (let position = 0; position < field.layers.length; position++) {
        const colorOfFill = colorOf(channelsOfAccent, OPACITIES_OF_LAYERS[position]);
        drawLayer(context, field, field.layers[position], colorOfFill, colorOfGloss);
      }
    },
    tap: (x) => {
      field = addRippleToSwellAt(field, x);
    },
  };
}
