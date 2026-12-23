import type { Language } from '@/00_shared/01_types/language.ts';
import { WITHOUT_TIME } from '@/00_shared/02_constants/options.ts';
import { pickOne } from '@/00_shared/03_functions_pure/pickOne.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import type { PicksUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import type { FlagToGuess, SlotOfName, StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import { COUNTRIES_OF_FLAGS } from '@/01_game_flags/02_constants/countriesOfFlags.ts';
import { MAXIMUM_POINTS_PER_FLAG } from '@/01_game_flags/02_constants/rulesOfFlags.ts';

const MARKS_OF_ACCENTS = /[̀-ͯ]/g;
const LETTER_OF_ALPHABET = /^[A-Z]$/;

export function lettersOfName(name: string): string[] {
  const withoutAccents = name.normalize('NFD').replace(MARKS_OF_ACCENTS, '').toUpperCase();
  const letters: string[] = [];
  for (const character of withoutAccents) {
    if (LETTER_OF_ALPHABET.test(character) && !letters.includes(character)) letters.push(character);
  }
  return letters;
}

function letterOfCharacter(character: string): string {
  return character.normalize('NFD').replace(MARKS_OF_ACCENTS, '').toUpperCase();
}

export function slotsOfName(name: string, lettersTried: string[], isEverythingShown: boolean): SlotOfName[] {
  const slots: SlotOfName[] = [];
  for (const character of name) {
    const letter = letterOfCharacter(character);
    const isLetter = LETTER_OF_ALPHABET.test(letter);
    const isHidden = isLetter && !isEverythingShown && !lettersTried.includes(letter);
    slots.push({ character, isHidden });
  }
  return slots;
}

export function wordsOfSlots(slots: SlotOfName[]): SlotOfName[][] {
  const words: SlotOfName[][] = [[]];
  for (const slot of slots) {
    if (slot.character === ' ') words.push([]);
    else words[words.length - 1].push(slot);
  }
  return words;
}

function codeOfFlag(flag: FlagToGuess): string {
  return flag.code;
}

export function flagsToGuess(
  language: Language,
  countOfFlags: number,
  namesSeen: string[],
  random: () => number
): PicksUnseen<FlagToGuess> {
  return pickUnseen(COUNTRIES_OF_FLAGS[language], codeOfFlag, namesSeen, countOfFlags, random);
}

export function makeStateOfFlags(
  countOfPlayers: number,
  flags: FlagToGuess[],
  secondsBetweenHints: number,
  multiplierOfLastFlag: number,
  isZoomed: boolean
): StateOfFlags {
  return {
    flags,
    secondsBetweenHints,
    multiplierOfLastFlag,
    isZoomed,
    indexOfFlag: 0,
    lettersShown: [],
    secondsSinceLetter: 0,
    points: Array<number>(countOfPlayers).fill(0),
    indexOfSolver: null,
    pointsWon: 0,
    phase: 'guessing',
  };
}

function lettersHidden(state: StateOfFlags): string[] {
  const letters: string[] = [];
  for (const letter of lettersOfName(state.flags[state.indexOfFlag].name)) {
    if (!state.lettersShown.includes(letter)) letters.push(letter);
  }
  return letters;
}

export function isOnLastFlag(state: StateOfFlags): boolean {
  return state.indexOfFlag + 1 >= state.flags.length;
}

export function pointsOfFind(state: StateOfFlags): number {
  const multiplier = isOnLastFlag(state) ? state.multiplierOfLastFlag : 1;
  const countOfLetters = lettersOfName(state.flags[state.indexOfFlag].name).length;
  if (countOfLetters === 0) return multiplier;
  const points = Math.ceil((MAXIMUM_POINTS_PER_FLAG * lettersHidden(state).length) / countOfLetters);
  return multiplier * Math.max(1, points);
}

export function hasTimedLetters(state: StateOfFlags): boolean {
  return state.secondsBetweenHints !== WITHOUT_TIME;
}

export function secondsBeforeNextHint(state: StateOfFlags): number {
  return state.secondsBetweenHints - state.secondsSinceLetter;
}

export function showLetter(state: StateOfFlags, random: () => number): StateOfFlags {
  if (state.phase !== 'guessing') return state;
  const hidden = lettersHidden(state);
  const lettersShown = [...state.lettersShown, pickOne(hidden, random)];
  const phase = hidden.length === 1 ? 'revealed' : 'guessing';
  return { ...state, secondsSinceLetter: 0, lettersShown, phase };
}

export function tickFlag(state: StateOfFlags, random: () => number): StateOfFlags {
  if (state.phase !== 'guessing' || !hasTimedLetters(state)) return state;
  const secondsSinceLetter = state.secondsSinceLetter + 1;
  if (secondsSinceLetter >= state.secondsBetweenHints) return showLetter(state, random);
  return { ...state, secondsSinceLetter };
}

export function canClaimFlag(state: StateOfFlags): boolean {
  return state.phase === 'guessing' || (state.phase === 'revealed' && state.indexOfSolver !== null);
}

export function claimFlag(state: StateOfFlags, indexOfPlayer: number): StateOfFlags {
  if (!canClaimFlag(state)) return state;
  const { indexOfSolver } = state;
  const pointsWon = indexOfSolver === null ? pointsOfFind(state) : state.pointsWon;
  const points = [...state.points];
  if (indexOfSolver !== null) points[indexOfSolver] -= pointsWon;
  points[indexOfPlayer] += pointsWon;
  return { ...state, points, indexOfSolver: indexOfPlayer, pointsWon, phase: 'revealed' };
}

export function skipFlag(state: StateOfFlags): StateOfFlags {
  if (state.phase !== 'guessing') return state;
  return { ...state, phase: 'revealed' };
}

export function goToNextFlag(state: StateOfFlags): StateOfFlags {
  if (state.phase !== 'revealed') return state;
  if (isOnLastFlag(state)) return { ...state, phase: 'finished' };
  return {
    ...state,
    indexOfFlag: state.indexOfFlag + 1,
    lettersShown: [],
    secondsSinceLetter: 0,
    indexOfSolver: null,
    pointsWon: 0,
    phase: 'guessing',
  };
}

export function indexesOfPlayersByRank(state: StateOfFlags): number[] {
  const indexes: number[] = [];
  for (let index = 0; index < state.points.length; index++) {
    indexes.push(index);
  }
  return indexes.sort((first, second) => state.points[second] - state.points[first]);
}

export function indexesOfWinners(state: StateOfFlags): number[] {
  const winners: number[] = [];
  const bestPoints = Math.max(...state.points);
  for (let index = 0; index < state.points.length; index++) {
    if (state.points[index] === bestPoints) winners.push(index);
  }
  return winners;
}
