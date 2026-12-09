import type { RoleCard } from '@/00-shared/01-types/roleCard.ts';
import type { Round } from '@/00-shared/01-types/round.ts';
import { pickOne } from '@/00-shared/03-functions-pure/pickOne.ts';
import { shuffle } from '@/00-shared/03-functions-pure/shuffle.ts';
import { SECONDS_OF_QUESTIONS } from '@/01-game-insider/02-constants/rulesOfInsider.ts';
import wordsOfInsider from '@/01-game-insider/02-constants/wordsOfInsider.json';

export function roundOfInsider(countOfPlayers: number, random: () => number): Round {
  const secretWord = pickOne(wordsOfInsider, random);
  const cardOfMaster: RoleCard = { theme: null, role: 'Maître du jeu', sentence: 'Mot secret :', secretWord };
  const cardOfInsider: RoleCard = { theme: null, role: 'Insider', sentence: 'Mot secret :', secretWord };
  const cardOfCitizen: RoleCard = { theme: null, role: 'Citoyen', sentence: 'Tu ne sais rien.', secretWord: null };

  const cards = [cardOfMaster, cardOfInsider];
  while (cards.length < countOfPlayers) {
    cards.push(cardOfCitizen);
  }

  return {
    cards: shuffle(cards, random),
    summary: 'Le maître du jeu lance le chrono et répond par oui, non ou je ne sais pas.',
    phases: [{ name: '⏱️ Questions', seconds: SECONDS_OF_QUESTIONS }],
  };
}
