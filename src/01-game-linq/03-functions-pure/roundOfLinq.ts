import type { RoleCard } from '@/00-shared/01-types/roleCard.ts';
import type { Round } from '@/00-shared/01-types/round.ts';
import { pickOne } from '@/00-shared/03-functions-pure/pickOne.ts';
import { shuffle } from '@/00-shared/03-functions-pure/shuffle.ts';
import { COUNT_OF_SPIES } from '@/01-game-linq/02-constants/rulesOfLinq.ts';
import wordsOfLinq from '@/01-game-linq/02-constants/wordsOfLinq.json';

export function roundOfLinq(countOfPlayers: number, random: () => number): Round {
  const secretWord = pickOne(wordsOfLinq, random);
  const cardOfSpy: RoleCard = { theme: null, role: 'Espion', sentence: 'Mot secret :', secretWord };
  const cardOfCounterSpy: RoleCard = {
    theme: null,
    role: 'Contre-espion',
    sentence: 'Carte neutre.',
    secretWord: null,
  };

  const cards: RoleCard[] = [];
  while (cards.length < COUNT_OF_SPIES) {
    cards.push(cardOfSpy);
  }
  while (cards.length < countOfPlayers) {
    cards.push(cardOfCounterSpy);
  }

  return {
    cards: shuffle(cards, random),
    summary: 'Les joueurs donnent leurs mots indices dans cet ordre.',
    phases: [],
  };
}
