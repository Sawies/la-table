import type { DrawingOfCanvas } from '@/00_shared/01_types/drawingOfCanvas.ts';
import type { Leaf } from '@/00_shared/01_types/fieldOfLeaves.ts';
import { SECONDS_PER_FRAME } from '@/00_shared/02_constants/canvas.ts';
import {
  OPACITY_OF_FALLING_LEAF,
  OPACITY_OF_LANDED_LEAF,
  SATURATION_AND_LIGHTNESS_OF_LEAF,
  SHARE_OF_LEAF_WIDTH_FOR_HEIGHT,
} from '@/00_shared/02_constants/leaves.ts';
import { makeFieldOfLeaves, scatterLeavesAt, stepFieldOfLeaves } from '@/00_shared/03_functions_pure/leaves.ts';
import { readColorOfPage } from '@/00_shared/04_functions_external/colorsOfPage.ts';

function drawLeaf(context: CanvasRenderingContext2D, leaf: Leaf): void {
  const opacity = leaf.isLanded ? OPACITY_OF_LANDED_LEAF : OPACITY_OF_FALLING_LEAF;
  context.fillStyle = 'hsla(' + leaf.hue + ', ' + SATURATION_AND_LIGHTNESS_OF_LEAF + ', ' + opacity + ')';
  context.beginPath();
  context.ellipse(leaf.x, leaf.y, leaf.size, leaf.size * SHARE_OF_LEAF_WIDTH_FOR_HEIGHT, leaf.angle, 0, Math.PI * 2);
  context.fill();
}

export function makeDrawingOfLeaves(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  random: () => number
): DrawingOfCanvas {
  const colorOfPage = readColorOfPage('--color-layer-0');
  let field = makeFieldOfLeaves(width, height, random);

  return {
    drawFrame: () => {
      field = stepFieldOfLeaves(field, SECONDS_PER_FRAME);
      context.globalAlpha = 1;
      context.fillStyle = colorOfPage;
      context.fillRect(0, 0, width, height);
      for (const leaf of field.leaves) {
        drawLeaf(context, leaf);
      }
    },
    tap: (x, y) => {
      field = scatterLeavesAt(field, x, y, random);
    },
  };
}
