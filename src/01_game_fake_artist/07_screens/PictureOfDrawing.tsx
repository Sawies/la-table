import { useEffect, useRef } from 'react';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { frameOfWholeDrawing } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';
import { startShowingStrokes } from '@/01_game_fake_artist/04_functions_external/inkOfSheet.ts';
import './PictureOfDrawing.css';

interface PropertiesOfPictureOfDrawing {
  strokes: StrokeOfDrawing[];
  label: string;
}

export function PictureOfDrawing({ strokes, label }: PropertiesOfPictureOfDrawing) {
  const referenceOfCanvas = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (referenceOfCanvas.current === null) return;
    return startShowingStrokes(referenceOfCanvas.current, strokes, frameOfWholeDrawing);
  }, [strokes]);

  return <canvas ref={referenceOfCanvas} className="picture-of-drawing" role="img" aria-label={label} />;
}
