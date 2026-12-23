import { useEffect, useRef } from 'react';
import type { Point } from '@/00_shared/01_types/point.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { frameOfFullSheet } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';
import { startShowingStrokes } from '@/01_game_fake_artist/04_functions_external/inkOfSheet.ts';
import { startPenOnSheet } from '@/01_game_fake_artist/04_functions_external/penOfSheet.ts';
import './SheetOfDrawing.css';

interface PropertiesOfSheetOfDrawing {
  strokes: StrokeOfDrawing[];
  color: string;
  label: string;
  onStroke: (points: Point[]) => void;
}

export function SheetOfDrawing({ strokes, color, label, onStroke }: PropertiesOfSheetOfDrawing) {
  const referenceOfCanvas = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (referenceOfCanvas.current === null) return;
    return startShowingStrokes(referenceOfCanvas.current, strokes, frameOfFullSheet);
  }, [strokes]);

  useEffect(() => {
    if (referenceOfCanvas.current === null) return;
    return startPenOnSheet(referenceOfCanvas.current, color, onStroke);
  }, [color, onStroke]);

  return <canvas ref={referenceOfCanvas} className="sheet-of-drawing" role="img" aria-label={label} />;
}
