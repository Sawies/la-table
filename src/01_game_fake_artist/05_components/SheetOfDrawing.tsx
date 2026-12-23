import type { CSSProperties, PointerEvent } from 'react';
import type { Point } from '@/00_shared/01_types/point.ts';
import './SheetOfDrawing.css';

const SIZE_OF_SHEET = 300;

interface LineOfSheet {
  path: string;
  hue: number;
}

interface PropertiesOfSheetOfDrawing {
  lines: LineOfSheet[];
  label: string;
  isLocked: boolean;
  onMount: (sheet: Element | null) => () => void;
  onStart: (point: Point) => void;
  onMove: (point: Point) => void;
}

function pointOfEvent(event: PointerEvent<SVGSVGElement>): Point {
  const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
  return {
    x: ((event.clientX - left) * SIZE_OF_SHEET) / width,
    y: ((event.clientY - top) * SIZE_OF_SHEET) / height,
  };
}

function styleOfHue(hue: number): CSSProperties {
  return { '--hue-of-player': hue } as CSSProperties;
}

export function SheetOfDrawing({ lines, label, isLocked, onMount, onStart, onMove }: PropertiesOfSheetOfDrawing) {
  function startLine(event: PointerEvent<SVGSVGElement>) {
    if (isLocked || !event.isPrimary) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    onStart(pointOfEvent(event));
  }

  function moveLine(event: PointerEvent<SVGSVGElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    onMove(pointOfEvent(event));
  }

  return (
    <svg
      ref={onMount}
      className="sheet-of-drawing"
      viewBox={`0 0 ${SIZE_OF_SHEET} ${SIZE_OF_SHEET}`}
      role="img"
      aria-label={label}
      onPointerDown={startLine}
      onPointerMove={moveLine}>
      {lines.map((line, position) => (
        <path key={position} className="sheet-of-drawing__line" d={line.path} style={styleOfHue(line.hue)} />
      ))}
    </svg>
  );
}
