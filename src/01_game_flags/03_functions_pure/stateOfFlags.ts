import type { Language } from '@/00_shared/01_types/language.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import type { PicksUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import type { FlagToGuess, SlotOfName, StateOfFlags } from '@/01_game_flags/01_types/stateOfFlags.ts';
import { COUNTRIES_OF_FLAGS } from '@/01_game_flags/02_constants/countriesOfFlags.ts';
import { COUNT_OF_FLAGS_PER_GAME, LIVES_PER_PLAYER } from '@/01_game_flags/02_constants/rulesOfFlags.ts';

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

function codeOfFlag(flag: FlagToGuess): string {
  return flag.code;
}

export function flagsToGuess(language: Language, namesSeen: string[], random: () => number): PicksUnseen<FlagToGuess> {
  return pickUnseen(COUNTRIES_OF_FLAGS[language], codeOfFlag, namesSeen, COUNT_OF_FLAGS_PER_GAME, random);
}

export function makeStateOfFlags(countOfPlayers: number, flags: FlagToGuess[]): StateOfFlags {
  return {
    flags,
    indexOfFlag: 0,
    lettersTried: [],
    lives: Array<number>(countOfPlayers).fill(LIVES_PER_PLAYER),
    points: Array<number>(countOfPlayers).fill(0),
    indexOfPlayer: 0,
    indexOfSolver: null,
    phase: 'guessing',
  };
}

function countOfPlayersAlive(lives: number[]): number {
  let count = 0;
  for (const livesOfPlayer of lives) {
    if (livesOfPlayer > 0) count += 1;
  }
  return count;
}

function indexOfNextPlayerAlive(lives: number[], indexOfPlayer: number): number {
  for (let step = 1; step <= lives.length; step++) {
    const index = (indexOfPlayer + step) % lives.length;
    if (lives[index] > 0) return index;
  }
  return indexOfPlayer;
}

function isGameOverBecauseOfElimination(lives: number[]): boolean {
  return lives.length > 1 && countOfPlayersAlive(lives) <= 1;
}

function isNameFound(name: string, lettersTried: string[]): boolean {
  for (const letter of lettersOfName(name)) {
    if (!lettersTried.includes(letter)) return false;
  }
  return true;
}

export function guessLetter(state: StateOfFlags, letter: string): StateOfFlags {
  if (state.phase !== 'guessing' || state.lettersTried.includes(letter)) return state;
  const lettersTried = [...state.lettersTried, letter];
  const name = state.flags[state.indexOfFlag].name;

  if (lettersOfName(name).includes(letter)) {
    if (!isNameFound(name, lettersTried)) return { ...state, lettersTried };
    const points = state.points.with(state.indexOfPlayer, state.points[state.indexOfPlayer] + 1);
    return { ...state, lettersTried, points, indexOfSolver: state.indexOfPlayer, phase: 'revealed' };
  }

  const lives = state.lives.with(state.indexOfPlayer, state.lives[state.indexOfPlayer] - 1);
  if (isGameOverBecauseOfElimination(lives)) return { ...state, lettersTried, lives, phase: 'finished' };
  return { ...state, lettersTried, lives, indexOfPlayer: indexOfNextPlayerAlive(lives, state.indexOfPlayer) };
}

export function skipFlag(state: StateOfFlags): StateOfFlags {
  if (state.phase !== 'guessing') return state;
  return { ...state, indexOfSolver: null, phase: 'revealed' };
}

export function goToNextFlag(state: StateOfFlags): StateOfFlags {
  if (state.phase !== 'revealed') return state;
  const isLastFlag = state.indexOfFlag + 1 >= state.flags.length;
  if (isLastFlag) return { ...state, phase: 'finished' };
  return {
    ...state,
    indexOfFlag: state.indexOfFlag + 1,
    lettersTried: [],
    indexOfPlayer: indexOfNextPlayerAlive(state.lives, state.indexOfPlayer),
    indexOfSolver: null,
    phase: 'guessing',
  };
}

export function indexesOfPlayersByRank(state: StateOfFlags): number[] {
  const indexes: number[] = [];
  for (let index = 0; index < state.points.length; index++) {
    indexes.push(index);
  }
  return indexes.sort((first, second) => {
    if (state.points[second] !== state.points[first]) return state.points[second] - state.points[first];
    return state.lives[second] - state.lives[first];
  });
}
