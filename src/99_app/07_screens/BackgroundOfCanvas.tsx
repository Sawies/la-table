import { useEffect, useRef } from 'react';
import type { EventOfTap, MakerOfDrawing } from '@/00_shared/01_types/drawingOfCanvas.ts';
import { randomNumber } from '@/00_shared/04_functions_external/randomNumber.ts';
import { startLoopOfCanvas } from '@/00_shared/04_functions_external/startLoopOfCanvas.ts';
import './BackgroundOfCanvas.css';

interface PropertiesOfBackgroundOfCanvas {
  maker: MakerOfDrawing;
  eventOfTap: EventOfTap;
}

export function BackgroundOfCanvas({ maker, eventOfTap }: PropertiesOfBackgroundOfCanvas) {
  const referenceOfCanvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (referenceOfCanvas.current === null) return;
    return startLoopOfCanvas(referenceOfCanvas.current, maker, eventOfTap, randomNumber);
  }, [maker, eventOfTap]);

  return <canvas ref={referenceOfCanvas} className="background-of-canvas" aria-hidden="true" />;
}
