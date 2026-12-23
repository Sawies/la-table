import { expect, test } from 'bun:test';
import { useStoreOfTimer } from '@/00_shared/06_stores/storeOfTimer.ts';

test('the timer waits, counts down, then stops at zero', () => {
  const { loadSeconds, toggleRunning, tick } = useStoreOfTimer.getState();
  loadSeconds(2);
  expect(useStoreOfTimer.getState().isRunning).toBe(false);
  toggleRunning();
  tick();
  expect(useStoreOfTimer.getState()).toMatchObject({ secondsLeft: 1, isRunning: true });
  tick();
  expect(useStoreOfTimer.getState()).toMatchObject({ secondsLeft: 0, isRunning: false });
  toggleRunning();
  expect(useStoreOfTimer.getState().isRunning).toBe(false);
});

test('a restart gives all the seconds back, and waits', () => {
  const { loadSeconds, toggleRunning, tick, restart } = useStoreOfTimer.getState();
  loadSeconds(5);
  toggleRunning();
  tick();
  restart();
  expect(useStoreOfTimer.getState()).toMatchObject({ secondsLeft: 5, isRunning: false });
});
