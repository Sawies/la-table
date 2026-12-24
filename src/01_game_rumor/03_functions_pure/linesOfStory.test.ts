import { expect, test } from 'bun:test';
import { TEXTS_OF_RUMOR } from '@/01_game_rumor/02_constants/textsOfRumor.ts';
import { linesOfStory } from '@/01_game_rumor/03_functions_pure/linesOfStory.ts';

test('each piece of the story starts with the words of its kind, about the star', () => {
  const texts = TEXTS_OF_RUMOR.english;
  const lines = linesOfStory([{ kind: 'place', text: 'at the pool', indexOfAuthor: 1 }], 'Ana', texts);
  expect(lines).toEqual([{ start: texts.startsOfPieces.place.replace('{name}', 'Ana'), text: 'at the pool' }]);
});
