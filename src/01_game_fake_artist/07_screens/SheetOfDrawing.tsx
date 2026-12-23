import { useEffect, useRef } from 'react';
import type { Point } from '@/00_shared/01_types/point.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { startShowingStrokes } from '@/01_game_fake_artist/04_functions_external/inkOfSheet.ts';
import { startPenOnSheet } from '@/01_game_fake_artist/04_functions_external/penOfSheet.ts';
import './SheetOfDrawing.css';

interface PropertiesOfSheetOfDrawing {
  strokes: StrokeOfDrawing[];
  label: string;
  colorOfPen: string | null;
  onStroke: (points: Point[]) => void;
}

export function SheetOfDrawing({ strokes, label, colorOfPen, onStroke }: PropertiesOfSheetOfDrawing) {
  const referenceOfCanvas = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (referenceOfCanvas.current === null) return;
    return startShowingStrokes(referenceOfCanvas.current, strokes);
  }, [strokes]);

  useEffect(() => {
    if (referenceOfCanvas.current === null || colorOfPen === null) return;
    return startPenOnSheet(referenceOfCanvas.current, colorOfPen, onStroke);
  }, [colorOfPen, onStroke]);

  return <canvas ref={referenceOfCanvas} className="sheet-of-drawing" role="img" aria-label={label} />;
}
