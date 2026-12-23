import { create } from 'zustand';
import type { StrokeOfDrawing } from '@/01_game_fake_artist/01_types/strokeOfDrawing.ts';
import { strokesWithoutLastOfTurn, strokesWithoutTurn } from '@/01_game_fake_artist/03_functions_pure/drawing.ts';

interface StoreOfDrawing {
  strokes: StrokeOfDrawing[];
  add: (stroke: StrokeOfDrawing) => void;
  undo: (indexOfTurn: number) => void;
  eraseTurn: (indexOfTurn: number) => void;
  clear: () => void;
}

export const useStoreOfDrawing = create<StoreOfDrawing>((set) => ({
  strokes: [],
  add: (stroke) => set((store) => ({ strokes: [...store.strokes, stroke] })),
  undo: (indexOfTurn) => set((store) => ({ strokes: strokesWithoutLastOfTurn(store.strokes, indexOfTurn) })),
  eraseTurn: (indexOfTurn) => set((store) => ({ strokes: strokesWithoutTurn(store.strokes, indexOfTurn) })),
  clear: () => set({ strokes: [] }),
}));
