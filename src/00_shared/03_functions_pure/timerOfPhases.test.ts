import { expect, test } from 'bun:test';
import type { PhaseOfTimer } from '@/00_shared/01_types/phaseOfTimer.ts';
import { startingStateOfTimer, stateOfTimerAfterOneSecond } from '@/00_shared/03_functions_pure/timerOfPhases.ts';

const PHASES: PhaseOfTimer[] = [
  { name: 'Drawing', seconds: 1 },
  { name: 'Debate', seconds: 2 },
];

test('the timer starts at the beginning of the first phase', () => {
  expect(startingStateOfTimer(PHASES)).toEqual({ indexOfPhase: 0, secondsLeft: 1, isFinished: false });
});

test('without any phase, the timer is already finished', () => {
  expect(startingStateOfTimer([]).isFinished).toBe(true);
});

test('at zero, the timer moves to the next phase, then finishes after the last one', () => {
  let state = startingStateOfTimer(PHASES);
  state = stateOfTimerAfterOneSecond(state, PHASES);
  expect(state).toEqual({ indexOfPhase: 0, secondsLeft: 0, isFinished: false });
  state = stateOfTimerAfterOneSecond(state, PHASES);
  expect(state).toEqual({ indexOfPhase: 1, secondsLeft: 2, isFinished: false });
  state = stateOfTimerAfterOneSecond(stateOfTimerAfterOneSecond(state, PHASES), PHASES);
  state = stateOfTimerAfterOneSecond(state, PHASES);
  expect(state.isFinished).toBe(true);
});
