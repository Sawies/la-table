import type { DrawingOfCanvas } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { BodyOfSpace, FieldOfSpace } from '@/00_shared/01_types/fieldOfSpace.ts';
import { SECONDS_PER_FRAME } from '@/00_shared/02_constants/canvas.ts';
import {
  BLOBS_OF_SPACE,
  OPACITY_OF_BLOB,
  OPACITY_OF_GLOW,
  OPACITY_OF_TRAIL,
  SCALE_OF_GLOW,
  SHARE_OF_BLOB_DRIFT,
  SHARE_OF_BLOB_RADIUS,
  SIZE_OF_TRAIL_DOT,
} from '@/00_shared/02_constants/space.ts';
import {
  kickBodiesOfSpace,
  makeFieldOfSpace,
  moveStarOfSpaceTo,
  stepFieldOfSpace,
} from '@/00_shared/03_functions_pure/space.ts';
import { readColorOfPage } from '@/00_shared/04_functions_external/colorsOfPage.ts';

function colorOf(channels: string, opacity: number): string {
  return 'rgba(' + channels + ', ' + opacity + ')';
}

function drawBlobs(context: CanvasRenderingContext2D, field: FieldOfSpace): void {
  const radius = Math.max(field.width, field.height) * SHARE_OF_BLOB_RADIUS;
  context.globalCompositeOperation = 'lighter';
  for (const blob of BLOBS_OF_SPACE) {
    const centerX =
      field.width * blob.shareOfWidth +
      Math.sin(field.seconds * blob.speed + blob.phase) * field.width * SHARE_OF_BLOB_DRIFT;
    const centerY =
      field.height * blob.shareOfHeight +
      Math.cos(field.seconds * blob.speed * 0.8 + blob.phase) * field.height * SHARE_OF_BLOB_DRIFT;
    context.save();
    context.translate(centerX, centerY);
    context.scale(blob.squishX, blob.squishY);
    const gradient = context.createRadialGradient(0, 0, 0, 0, 0, radius);
    gradient.addColorStop(0, colorOf(blob.channels, OPACITY_OF_BLOB));
    gradient.addColorStop(1, colorOf(blob.channels, 0));
    context.fillStyle = gradient;
    context.fillRect(-radius, -radius, radius * 2, radius * 2);
    context.restore();
  }
  context.globalCompositeOperation = 'source-over';
}

function drawBody(context: CanvasRenderingContext2D, body: BodyOfSpace): void {
  for (let position = 0; position < body.trail.length; position++) {
    const point = body.trail[position];
    context.fillStyle = colorOf(body.channels, (position / body.trail.length) * OPACITY_OF_TRAIL);
    context.fillRect(point.x, point.y, SIZE_OF_TRAIL_DOT, SIZE_OF_TRAIL_DOT);
  }
  const radiusOfGlow = body.radius * SCALE_OF_GLOW;
  const glow = context.createRadialGradient(body.x, body.y, 0, body.x, body.y, radiusOfGlow);
  glow.addColorStop(0, colorOf(body.channels, OPACITY_OF_GLOW));
  glow.addColorStop(1, colorOf(body.channels, 0));
  context.fillStyle = glow;
  context.beginPath();
  context.arc(body.x, body.y, radiusOfGlow, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = colorOf(body.channels, 0.95);
  context.beginPath();
  context.arc(body.x, body.y, body.radius, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = 'rgba(255, 255, 255, 0.5)';
  context.beginPath();
  context.arc(body.x - body.radius * 0.3, body.y - body.radius * 0.3, body.radius * 0.35, 0, Math.PI * 2);
  context.fill();
}

export function makeDrawingOfSpace(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  random: () => number
): DrawingOfCanvas {
  const colorOfPage = readColorOfPage('--color-layer-0');
  let field = makeFieldOfSpace(width, height, random);

  return {
    drawFrame: () => {
      field = stepFieldOfSpace(field, SECONDS_PER_FRAME);
      context.globalAlpha = 1;
      context.fillStyle = colorOfPage;
      context.fillRect(0, 0, width, height);
      drawBlobs(context, field);
      for (const body of field.bodies) {
        drawBody(context, body);
      }
    },
    tap: (x, y) => {
      field = moveStarOfSpaceTo(kickBodiesOfSpace(field, random), x, y);
    },
  };
}
