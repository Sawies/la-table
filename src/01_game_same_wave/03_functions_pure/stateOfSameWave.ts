import type { Language } from '@/00_shared/01_types/language.ts';
import type { TurnOfPlayer } from '@/00_shared/01_types/turnOfPlayer.ts';
import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import type { PicksUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import type { ScaleOfOpposites, StateOfSameWave } from '@/01_game_same_wave/01_types/stateOfSameWave.ts';
import { MAXIMUM_POINTS_PER_TURN, MIDDLE_OF_SCALE } from '@/01_game_same_wave/02_constants/rulesOfSameWave.ts';
import { SCALES_OF_SAME_WAVE } from '@/01_game_same_wave/02_constants/scalesOfSameWave.ts';
import { pointsOfNeedle, randomTarget } from '@/01_game_same_wave/03_functions_pure/targetOfScale.ts';

function nameOfScale(scale: ScaleOfOpposites): string {
  return scale.left + ' / ' + scale.right;
}

export function scalesToPlay(
  language: Language,
  countOfScales: number,
  namesSeen: string[],
  random: () => number
): PicksUnseen<ScaleOfOpposites> {
  return pickUnseen(SCALES_OF_SAME_WAVE[language], nameOfScale, namesSeen, countOfScales, random);
}

export function makeStateOfSameWave(
  turns: TurnOfPlayer[],
  scales: ScaleOfOpposites[],
  widthOfZone: number,
  random: () => number
): StateOfSameWave {
  const targets: number[] = [];
  for (let turn = 0; turn < scales.length; turn += 1) {
    targets.push(randomTarget(random));
  }
  return {
    turns: turns.slice(0, scales.length),
    scales,
    targets,
    widthOfZone,
    indexOfTurn: 0,
    positionOfNeedle: MIDDLE_OF_SCALE,
    pointsOfTurns: [],
    phase: 'passing',
  };
}

export function seeTarget(state: StateOfSameWave): StateOfSameWave {
  if (state.phase !== 'passing') return state;
  return { ...state, phase: 'looking' };
}

export function changeScale(
  state: StateOfSameWave,
  allScales: ScaleOfOpposites[],
  random: () => number
): StateOfSameWave {
  if (state.phase !== 'looking') return state;
  const namesInPlay = new Set<string>();
  for (const scale of state.scales) {
    namesInPlay.add(nameOfScale(scale));
  }
  const candidates: ScaleOfOpposites[] = [];
  for (const scale of allScales) {
    if (!namesInPlay.has(nameOfScale(scale))) candidates.push(scale);
  }
  if (candidates.length === 0) return state;
  return {
    ...state,
    scales: state.scales.with(state.indexOfTurn, pickOne(candidates, random)),
    targets: state.targets.with(state.indexOfTurn, randomTarget(random)),
  };
}

export function hideTarget(state: StateOfSameWave): StateOfSameWave {
  if (state.phase !== 'looking') return state;
  return { ...state, positionOfNeedle: MIDDLE_OF_SCALE, phase: 'guessing' };
}

export function moveNeedle(state: StateOfSameWave, positionOfNeedle: number): StateOfSameWave {
  if (state.phase !== 'guessing') return state;
  return { ...state, positionOfNeedle };
}

export function revealTarget(state: StateOfSameWave): StateOfSameWave {
  if (state.phase !== 'guessing') return state;
  const points = pointsOfNeedle(state.positionOfNeedle, state.targets[state.indexOfTurn], state.widthOfZone);
  return { ...state, pointsOfTurns: [...state.pointsOfTurns, points], phase: 'revealed' };
}

export function isOnLastTurn(state: StateOfSameWave): boolean {
  return state.indexOfTurn + 1 >= state.turns.length;
}

export function goToNextTurn(state: StateOfSameWave): StateOfSameWave {
  if (state.phase !== 'revealed') return state;
  if (isOnLastTurn(state)) return { ...state, phase: 'finished' };
  return { ...state, indexOfTurn: state.indexOfTurn + 1, phase: 'passing' };
}

export function totalOfPoints(state: StateOfSameWave): number {
  let total = 0;
  for (const points of state.pointsOfTurns) {
    total += points;
  }
  return total;
}

export function maximumOfPoints(state: StateOfSameWave): number {
  return state.pointsOfTurns.length * MAXIMUM_POINTS_PER_TURN;
}

export function pointsOfPlayers(state: StateOfSameWave, countOfPlayers: number): number[] {
  const points = Array<number>(countOfPlayers).fill(0);
  for (const [indexOfTurn, pointsOfTurn] of state.pointsOfTurns.entries()) {
    points[state.turns[indexOfTurn].indexOfPlayer] += pointsOfTurn;
  }
  return points;
}

export function indexOfVerdict(state: StateOfSameWave, countOfVerdicts: number): number {
  const share = totalOfPoints(state) / maximumOfPoints(state);
  return Math.min(countOfVerdicts - 1, Math.floor(share * countOfVerdicts));
}
