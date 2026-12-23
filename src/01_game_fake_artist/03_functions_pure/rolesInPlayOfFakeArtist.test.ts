import { expect, test } from 'bun:test';
import { rolesInPlayOfFakeArtist } from '@/01_game_fake_artist/03_functions_pure/rolesInPlayOfFakeArtist.ts';

test('Fake Artist: only the roles that can be dealt are explained', () => {
  expect(rolesInPlayOfFakeArtist({ countOfImpostors: 1, hasUndercover: 0 })).toEqual(['player', 'impostor']);
  expect(rolesInPlayOfFakeArtist({ countOfImpostors: 0, hasUndercover: 1 })).toEqual(['player', 'wrongWord']);
});
