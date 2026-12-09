import { expect, test } from 'bun:test';
import { roundOfFakeArtist } from '@/01-game-fake-artist/03-functions-pure/roundOfFakeArtist.ts';

test('Fake Artist : un faussaire sans mot, un undercover, les autres artistes', () => {
  const round = roundOfFakeArtist(5, () => 0.5);
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.role);
  }
  expect(roles.sort()).toEqual(['Artiste', 'Artiste', 'Artiste', 'Fake Artist', 'Undercover']);
});

test('Fake Artist : deux tours de dessin de 20 s par joueur, puis une minute de débat', () => {
  const round = roundOfFakeArtist(5, () => 0);
  const seconds: number[] = [];
  for (const phase of round.phases) {
    seconds.push(phase.seconds);
  }
  expect(seconds).toEqual([100, 100, 60]);
});
