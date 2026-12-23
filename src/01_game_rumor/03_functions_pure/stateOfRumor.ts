import type { PieceOfRumor, RumorToWrite, StateOfRumor } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import { KINDS_IN_ORDER } from '@/01_game_rumor/02_constants/rulesOfRumor.ts';

export function makeStateOfRumor(rumors: RumorToWrite[], countOfPlayers: number): StateOfRumor {
  return {
    rumors,
    points: Array<number>(countOfPlayers).fill(0),
    indexOfRumor: 0,
    indexOfPart: 0,
    textsChosen: [],
    pieces: [],
    accusations: [],
    phase: 'passing',
  };
}

export function seeChoices(state: StateOfRumor): StateOfRumor {
  if (state.phase !== 'passing') return state;
  return { ...state, phase: 'choosing' };
}

function piecesInOrder(rumor: RumorToWrite, textsChosen: string[]): PieceOfRumor[] {
  const pieces: PieceOfRumor[] = [];
  for (const kind of KINDS_IN_ORDER) {
    const position = rumor.parts.findIndex((part) => part.kind === kind);
    if (position === -1) continue;
    pieces.push({ kind, text: textsChosen[position], indexOfAuthor: rumor.parts[position].indexOfAuthor });
  }
  return pieces;
}

export function choosePiece(state: StateOfRumor, text: string): StateOfRumor {
  if (state.phase !== 'choosing') return state;
  const rumor = state.rumors[state.indexOfRumor];
  const textsChosen = [...state.textsChosen, text];
  if (textsChosen.length < rumor.parts.length) {
    return { ...state, textsChosen, indexOfPart: state.indexOfPart + 1, phase: 'passing' };
  }
  return { ...state, textsChosen, pieces: piecesInOrder(rumor, textsChosen), phase: 'calling' };
}

export function readRumor(state: StateOfRumor): StateOfRumor {
  if (state.phase !== 'calling') return state;
  return { ...state, phase: 'reading' };
}

export function startAccusing(state: StateOfRumor): StateOfRumor {
  if (state.phase !== 'reading') return state;
  return { ...state, phase: 'accusing' };
}

export function authorsNotAccused(state: StateOfRumor): number[] {
  const authors: number[] = [];
  for (const { indexOfAuthor } of state.rumors[state.indexOfRumor].parts) {
    if (!state.accusations.includes(indexOfAuthor)) authors.push(indexOfAuthor);
  }
  return authors;
}

export function countOfAuthorsFound(state: StateOfRumor): number {
  let count = 0;
  for (const [position, { indexOfAuthor }] of state.pieces.entries()) {
    if (state.accusations[position] === indexOfAuthor) count += 1;
  }
  return count;
}

function pointsAfterAccusations(state: StateOfRumor): number[] {
  const points = [...state.points];
  const { indexOfStar } = state.rumors[state.indexOfRumor];
  for (const [position, { indexOfAuthor }] of state.pieces.entries()) {
    const isFound = state.accusations[position] === indexOfAuthor;
    points[isFound ? indexOfStar : indexOfAuthor] += 1;
  }
  return points;
}

export function accuseAuthor(state: StateOfRumor, indexOfAuthor: number): StateOfRumor {
  if (state.phase !== 'accusing') return state;
  const accused = { ...state, accusations: [...state.accusations, indexOfAuthor] };
  const authorsLeft = authorsNotAccused(accused);
  if (authorsLeft.length > 1) return accused;
  const complete = { ...accused, accusations: [...accused.accusations, ...authorsLeft] };
  return { ...complete, points: pointsAfterAccusations(complete), phase: 'revealed' };
}

export function isOnLastRumor(state: StateOfRumor): boolean {
  return state.indexOfRumor + 1 >= state.rumors.length;
}

export function goToNextRumor(state: StateOfRumor): StateOfRumor {
  if (state.phase !== 'revealed') return state;
  if (isOnLastRumor(state)) return { ...state, phase: 'finished' };
  return {
    ...state,
    indexOfRumor: state.indexOfRumor + 1,
    indexOfPart: 0,
    textsChosen: [],
    pieces: [],
    accusations: [],
    phase: 'passing',
  };
}
