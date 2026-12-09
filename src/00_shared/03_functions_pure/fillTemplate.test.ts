import { expect, test } from 'bun:test';
import { fillTemplate } from '@/00_shared/03_functions_pure/fillTemplate.ts';

test('a template gets every value in its place, in any order', () => {
  expect(fillTemplate('Turn: {position} / {count}', { position: 2, count: 7 })).toBe('Turn: 2 / 7');
  expect(fillTemplate('{count} joueurs, tour {position}', { position: 2, count: 7 })).toBe('7 joueurs, tour 2');
});

test('a template without a value keeps its place holder', () => {
  expect(fillTemplate('Theme: {theme}', {})).toBe('Theme: {theme}');
});
