import { expect, test } from 'bun:test';
import type { ValuesOfOptions } from '@/00_shared/01_types/optionOfGame.ts';
import { COUNT_AT_RANDOM } from '@/00_shared/02_constants/options.ts';
import { valuesOfOptionsCompleted } from '@/00_shared/03_functions_pure/optionsOfGame.ts';
import { OPTIONS_OF_FAKE_ARTIST } from '@/01_game_fake_artist/02_constants/optionsOfFakeArtist.ts';
import { rolesInPlayOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/rolesInPlayOfFakeArtist.ts';

function namesAndCounts(options: ValuesOfOptions): string[] {
  const lines: string[] = [];
  for (const { texts, count } of rolesInPlayOfFakeArtist(
    'english',
    valuesOfOptionsCompleted(OPTIONS_OF_FAKE_ARTIST, options)
  )) {
    lines.push(texts.name + ': ' + (count ?? 'others'));
  }
  return lines;
}

test('Fake Artist: only the roles that can be dealt are explained, with their number', () => {
  expect(namesAndCounts({ countOfImpostors: COUNT_AT_RANDOM, hasUndercover: 0 })).toEqual([
    'Impostor: 🎲 0 to 2',
    'Player: others',
  ]);
  expect(namesAndCounts({ countOfImpostors: 0, hasUndercover: 1 })).toEqual(['Wrong word: 1', 'Player: others']);
});
