import { expect, test } from 'bun:test';
import { roundOfInsider } from '@/01-game-insider/03-functions-pure/roundOfInsider.ts';

function countOfRole(roles: string[], role: string): number {
  let count = 0;
  for (const roleOfCard of roles) {
    if (roleOfCard === role) count += 1;
  }
  return count;
}

test('Insider : un maître du jeu, un insider, les autres citoyens', () => {
  const round = roundOfInsider(6, () => 0.5);
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.role);
  }
  expect(round.cards.length).toBe(6);
  expect(countOfRole(roles, 'Maître du jeu')).toBe(1);
  expect(countOfRole(roles, 'Insider')).toBe(1);
  expect(countOfRole(roles, 'Citoyen')).toBe(4);
});

test('Insider : seuls le maître du jeu et l insider voient le mot', () => {
  const round = roundOfInsider(5, () => 0);
  for (const card of round.cards) {
    expect(card.secretWord === null).toBe(card.role === 'Citoyen');
  }
});
