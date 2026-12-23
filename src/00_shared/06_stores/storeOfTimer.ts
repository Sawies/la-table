import { create } from 'zustand';

interface StoreOfTimer {
  secondsInTotal: number;
  secondsLeft: number;
  isRunning: boolean;
  loadSeconds: (seconds: number) => void;
  toggleRunning: () => void;
  restart: () => void;
  tick: () => void;
}

export const useStoreOfTimer = create<StoreOfTimer>((set) => ({
  secondsInTotal: 0,
  secondsLeft: 0,
  isRunning: false,

  loadSeconds: (seconds) => set({ secondsInTotal: seconds, secondsLeft: seconds, isRunning: false }),

  toggleRunning: () => set((store) => ({ isRunning: !store.isRunning && store.secondsLeft > 0 })),

  restart: () => set((store) => ({ secondsLeft: store.secondsInTotal, isRunning: false })),

  tick: () =>
    set((store) => {
      const secondsLeft = Math.max(0, store.secondsLeft - 1);
      return { secondsLeft, isRunning: store.isRunning && secondsLeft > 0 };
    }),
}));
