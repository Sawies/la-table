import { expect, test } from 'bun:test';
import type { PhaseOfTimer } from '@/00-shared/01-types/phaseOfTimer.ts';
import { startingStateOfTimer, stateOfTimerAfterOneSecond } from '@/00-shared/03-functions-pure/timerOfPhases.ts';

const PHASES: PhaseOfTimer[] = [
  { name: 'Dessin', seconds: 1 },
  { name: 'Débat', seconds: 2 },
];

test('le chrono commence au début de la première phase', () => {
  expect(startingStateOfTimer(PHASES)).toEqual({ indexOfPhase: 0, secondsLeft: 1, isFinished: false });
});

test('sans phase, le chrono est déjà fini', () => {
  expect(startingStateOfTimer([]).isFinished).toBe(true);
});

test('à zéro, le chrono passe à la phase suivante, puis finit après la dernière', () => {
  let state = startingStateOfTimer(PHASES);
  state = stateOfTimerAfterOneSecond(state, PHASES);
  expect(state).toEqual({ indexOfPhase: 0, secondsLeft: 0, isFinished: false });
  state = stateOfTimerAfterOneSecond(state, PHASES);
  expect(state).toEqual({ indexOfPhase: 1, secondsLeft: 2, isFinished: false });
  state = stateOfTimerAfterOneSecond(stateOfTimerAfterOneSecond(state, PHASES), PHASES);
  state = stateOfTimerAfterOneSecond(state, PHASES);
  expect(state.isFinished).toBe(true);
});
