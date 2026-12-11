import { expect, test } from 'bun:test';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import { TEXTS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/textsOfFakeArtist.ts';
import { roundOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/roundOfFakeArtist.ts';

const OPTIONS = valuesOfOptionsCompleted(OPTIONS_OF_FAKE_ARTIST, undefined);

test('Fake Artist: one fake without a word, one undercover, the others are artists', () => {
  const round = roundOfFakeArtist(5, 'french', OPTIONS, [], () => 0.5);
  const texts = TEXTS_OF_FAKE_ARTIST.french;
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.role);
  }
  const { roleOfArtist, roleOfFake, roleOfUndercover } = texts;
  expect(roles.sort()).toEqual([roleOfArtist, roleOfArtist, roleOfArtist, roleOfFake, roleOfUndercover].sort());
});

test('Fake Artist: two drawing turns of 20 s per player, then one minute of debate', () => {
  const round = roundOfFakeArtist(5, 'english', OPTIONS, [], () => 0);
  const seconds: number[] = [];
  for (const phase of round.phases) {
    seconds.push(phase.seconds);
  }
  expect(seconds).toEqual([100, 100, 60]);
});

test('Fake Artist: the summary and the phases speak the chosen language', () => {
  const round = roundOfFakeArtist(4, 'french', OPTIONS, [], () => 0);
  expect(round.summary.startsWith('Thème : ')).toBe(true);
  expect(round.phases[1]?.name).toBe('🎨 Dessin, tour 2 (4 × 20 s)');
});

test('Fake Artist: without the undercover, only the fake artist has no word', () => {
  const round = roundOfFakeArtist(4, 'english', { hasUndercover: 0, secondsOfDrawingPerPlayer: 20 }, [], () => 0);
  const { roleOfArtist, roleOfFake } = TEXTS_OF_FAKE_ARTIST.english;
  const roles: string[] = [];
  for (const card of round.cards) {
    roles.push(card.role);
  }
  expect(roles.sort()).toEqual([roleOfArtist, roleOfArtist, roleOfArtist, roleOfFake].sort());
  expect(round.summary).toBe(
    TEXTS_OF_FAKE_ARTIST.english.summaryWithoutUndercover.replace('{theme}', round.cards[0].theme ?? '')
  );
});

test('Fake Artist: the drawing time follows the option', () => {
  const round = roundOfFakeArtist(4, 'english', { hasUndercover: 1, secondsOfDrawingPerPlayer: 10 }, [], () => 0);
  expect(round.phases[0]?.seconds).toBe(40);
});
