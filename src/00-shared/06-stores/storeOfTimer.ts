import { create } from 'zustand';
import type { PhaseOfTimer } from '@/00-shared/01-types/phaseOfTimer.ts';
import type { StateOfTimer } from '@/00-shared/01-types/stateOfTimer.ts';
import { startingStateOfTimer, stateOfTimerAfterOneSecond } from '@/00-shared/03-functions-pure/timerOfPhases.ts';

interface StoreOfTimer {
  phases: PhaseOfTimer[];
  timer: StateOfTimer;
  isRunning: boolean;
  loadPhases: (phases: PhaseOfTimer[]) => void;
  toggleRunning: () => void;
  restart: () => void;
  tick: () => void;
}

export const useStoreOfTimer = create<StoreOfTimer>((set) => ({
  phases: [],
  timer: startingStateOfTimer([]),
  isRunning: false,

  loadPhases: (phases) => set({ phases, timer: startingStateOfTimer(phases), isRunning: false }),

  toggleRunning: () => set((store) => ({ isRunning: !store.isRunning && !store.timer.isFinished })),

  restart: () => set((store) => ({ timer: startingStateOfTimer(store.phases), isRunning: false })),

  tick: () =>
    set((store) => {
      const timer = stateOfTimerAfterOneSecond(store.timer, store.phases);
      return { timer, isRunning: store.isRunning && !timer.isFinished };
    }),
}));
