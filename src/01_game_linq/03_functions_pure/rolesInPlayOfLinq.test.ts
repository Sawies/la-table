import { expect, test } from 'bun:test';
import { rolesInPlayOfLinq } from '@/01_game_linq/03_functions_pure/rolesInPlayOfLinq.ts';

test('Linq: only the roles that can be dealt are explained', () => {
  expect(rolesInPlayOfLinq({ areRolesSecret: 0, hasFooledSpy: 0 })).toEqual(['partner', 'withoutWord']);
  expect(rolesInPlayOfLinq({ areRolesSecret: 0, hasFooledSpy: 1 })).toEqual(['partner', 'withoutWord', 'wrongWord']);
  expect(rolesInPlayOfLinq({ areRolesSecret: 1, hasFooledSpy: 0 })).toEqual(['partner', 'wrongWord']);
});
