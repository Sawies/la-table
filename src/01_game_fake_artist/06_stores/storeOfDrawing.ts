import { create } from 'zustand';
import type { Point } from '@/00_shared/01_types/point.ts';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { eraseStrokeOfTurn, extendLastStroke, startStroke } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';

interface StoreOfDrawing {
  strokes: StrokeOfDrawing[];
  start: (indexOfTurn: number, indexOfPlayer: number, point: Point) => void;
  extend: (point: Point) => void;
  erase: (indexOfTurn: number) => void;
  clear: () => void;
}

export const useStoreOfDrawing = create<StoreOfDrawing>((set) => ({
  strokes: [],
  start: (indexOfTurn, indexOfPlayer, point) =>
    set((store) => ({ strokes: startStroke(store.strokes, indexOfTurn, indexOfPlayer, point) })),
  extend: (point) => set((store) => ({ strokes: extendLastStroke(store.strokes, point) })),
  erase: (indexOfTurn) => set((store) => ({ strokes: eraseStrokeOfTurn(store.strokes, indexOfTurn) })),
  clear: () => set({ strokes: [] }),
}));
