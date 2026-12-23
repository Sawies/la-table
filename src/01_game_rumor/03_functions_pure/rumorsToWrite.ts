import type { Language } from '@/00_shared/01_types/language.ts';
import { nameOfWord } from '@/00_shared/03_functions_pure/nameOfWord.ts';
import { pickUnseen } from '@/00_shared/03_functions_pure/pickUnseen.ts';
import { shuffle } from '@/00_shared/03_functions_pure/shuffle.ts';
import type { KindOfPiece } from '@/01_game_rumor/01_types/kindOfPiece.ts';
import type { PartOfRumor, RumorToWrite } from '@/01_game_rumor/01_types/stateOfRumor.ts';
import { PIECES_OF_RUMOR } from '@/01_game_rumor/02_constants/piecesOfRumor.ts';
import { KINDS_ALWAYS_IN_RUMOR, KINDS_AT_RANDOM, KINDS_IN_ORDER } from '@/01_game_rumor/02_constants/rulesOfRumor.ts';

interface RumorsDealt {
  rumors: RumorToWrite[];
  namesSeen: string[];
}

export function kindsOfRumor(countOfAuthors: number, random: () => number): KindOfPiece[] {
  return [...KINDS_ALWAYS_IN_RUMOR, ...shuffle(KINDS_AT_RANDOM, random)].slice(0, countOfAuthors);
}

export function authorsOfRumor(indexOfStar: number, countOfPlayers: number, random: () => number): number[] {
  const authors: number[] = [];
  for (let distance = 1; distance < countOfPlayers; distance += 1) {
    authors.push((indexOfStar + distance) % countOfPlayers);
  }
  const authorsKept = shuffle(authors, random).slice(0, KINDS_IN_ORDER.length);
  return authors.filter((author) => authorsKept.includes(author));
}

function piecesSeenOfKind(pieces: string[], namesSeen: string[]): string[] {
  return pieces.filter((piece) => namesSeen.includes(piece));
}

export function rumorsToWrite(
  starsInOrder: number[],
  countOfPlayers: number,
  countOfChoices: number,
  language: Language,
  namesSeen: string[],
  random: () => number
): RumorsDealt {
  const pieces = PIECES_OF_RUMOR[language];
  const seenByKind = new Map<KindOfPiece, string[]>();
  for (const kind of KINDS_IN_ORDER) {
    seenByKind.set(kind, piecesSeenOfKind(pieces[kind], namesSeen));
  }
  const rumors: RumorToWrite[] = [];
  for (const indexOfStar of starsInOrder) {
    const authors = authorsOfRumor(indexOfStar, countOfPlayers, random);
    const kinds = shuffle(kindsOfRumor(authors.length, random), random);
    const parts: PartOfRumor[] = [];
    for (const [position, indexOfAuthor] of authors.entries()) {
      const kind = kinds[position];
      const dealt = pickUnseen(pieces[kind], nameOfWord, seenByKind.get(kind) ?? [], countOfChoices, random);
      seenByKind.set(kind, dealt.namesSeen);
      parts.push({ kind, indexOfAuthor, choices: dealt.picks });
    }
    rumors.push({ indexOfStar, parts });
  }
  return { rumors, namesSeen: [...seenByKind.values()].flat() };
}
