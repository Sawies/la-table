import type { Point } from '@/00_shared/01_types/point.ts';
import { keepPageStillUnder } from '@/00_shared/04_functions_external/keepPageStill.ts';
import {
  HEIGHT_OF_SHEET,
  MINIMUM_DISTANCE_BETWEEN_POINTS,
  WIDTH_OF_SHEET,
} from '@/01_game_fake_artist/02_constants/sheetOfDrawing.ts';
import { distanceOfPoints, pointInsideSheet } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';
import { drawNewestPoint } from '@/01_game_fake_artist/04_functions_external/inkOfSheet.ts';

function positionsOf(event: PointerEvent): PointerEvent[] {
  const positions = event.getCoalescedEvents?.() ?? [];
  return positions.length === 0 ? [event] : positions;
}

export function startPenOnSheet(
  canvas: HTMLCanvasElement,
  color: string,
  onStroke: (points: Point[]) => void
): () => void {
  let idOfFinger: number | null = null;
  let frame = canvas.getBoundingClientRect();
  let points: Point[] = [];

  function addPoint(event: PointerEvent): void {
    const point = pointInsideSheet({
      x: ((event.clientX - frame.left) * WIDTH_OF_SHEET) / frame.width,
      y: ((event.clientY - frame.top) * HEIGHT_OF_SHEET) / frame.height,
    });
    const last = points.at(-1);
    if (last !== undefined && distanceOfPoints(last, point) < MINIMUM_DISTANCE_BETWEEN_POINTS) return;
    points.push(point);
    drawNewestPoint(canvas, points, color);
  }

  function putPenDown(event: PointerEvent): void {
    event.stopPropagation();
    if (idOfFinger !== null || event.button !== 0) return;
    idOfFinger = event.pointerId;
    frame = canvas.getBoundingClientRect();
    points = [];
    addPoint(event);
  }

  function movePen(event: PointerEvent): void {
    if (event.pointerId !== idOfFinger) return;
    for (const position of positionsOf(event)) {
      addPoint(position);
    }
  }

  function finishStroke(): void {
    if (idOfFinger === null) return;
    idOfFinger = null;
    onStroke(points);
  }

  function liftPen(event: PointerEvent): void {
    if (event.pointerId === idOfFinger) finishStroke();
  }

  const releasePage = keepPageStillUnder(canvas);
  canvas.addEventListener('pointerdown', putPenDown);
  window.addEventListener('pointermove', movePen);
  window.addEventListener('pointerup', liftPen);
  window.addEventListener('pointercancel', liftPen);
  return () => {
    finishStroke();
    releasePage();
    canvas.removeEventListener('pointerdown', putPenDown);
    window.removeEventListener('pointermove', movePen);
    window.removeEventListener('pointerup', liftPen);
    window.removeEventListener('pointercancel', liftPen);
  };
}
