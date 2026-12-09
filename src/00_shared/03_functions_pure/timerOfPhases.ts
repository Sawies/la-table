import type { PhaseOfTimer } from '@/00_shared/01_types/phaseOfTimer.ts';
import type { StateOfTimer } from '@/00_shared/01_types/stateOfTimer.ts';

export function startingStateOfTimer(phases: PhaseOfTimer[]): StateOfTimer {
  if (phases.length === 0) return { indexOfPhase: 0, secondsLeft: 0, isFinished: true };
  return { indexOfPhase: 0, secondsLeft: phases[0].seconds, isFinished: false };
}

export function stateOfTimerAfterOneSecond(state: StateOfTimer, phases: PhaseOfTimer[]): StateOfTimer {
  if (state.isFinished) return state;
  if (state.secondsLeft > 0) return { ...state, secondsLeft: state.secondsLeft - 1 };
  const indexOfNextPhase = state.indexOfPhase + 1;
  if (indexOfNextPhase >= phases.length) return { ...state, isFinished: true };
  return { indexOfPhase: indexOfNextPhase, secondsLeft: phases[indexOfNextPhase].seconds, isFinished: false };
}
