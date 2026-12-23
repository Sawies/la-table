import { expect, test } from 'bun:test';
import { COUNTRIES_OF_FLAGS } from '@/01_game_flags/02_constants/countriesOfFlags.ts';
import { FLAGS } from '@/01_game_flags/02_constants/flags.ts';
import { shapesOfFlag } from '@/01_game_flags/03_functions_pure/shapesOfFlag.ts';

test('three vertical stripes make three rectangles side by side', () => {
  const shapes = shapesOfFlag('v:BWR');
  expect(shapes?.length).toBe(3);
  expect(shapes?.[1]).toMatchObject({ kind: 'rectangle', x: 10 });
});

test('a star has ten corners', () => {
  const shapes = shapesOfFlag('s:Y:5:5:3');
  expect(shapes?.[0]).toMatchObject({ kind: 'polygon' });
  const points = shapes?.[0].kind === 'polygon' ? shapes[0].points.split(' ') : [];
  expect(points.length).toBe(10);
});

test('a path keeps its place and its size, a line keeps its width', () => {
  expect(shapesOfFlag('d:R:M0,0L1,1Z:15:10:2')?.[0]).toMatchObject({ kind: 'path', x: 15, y: 10, scale: 2 });
  expect(shapesOfFlag('l:B:0.5:M0,0L1,1')?.[0]).toMatchObject({ kind: 'line', width: 0.5, path: 'M0,0L1,1' });
});

test('a grid draws every star', () => {
  expect(shapesOfFlag('g:W:1:1:0.4:6:5:2:2')?.length).toBe(30);
});

test('an unknown color or kind gives nothing', () => {
  expect(shapesOfFlag('h:BQR')).toBeNull();
  expect(shapesOfFlag('z:R:1:2')).toBeNull();
  expect(shapesOfFlag('r:R:1:2')).toBeNull();
});

test('every flag of the game can be drawn', () => {
  for (const [code, specification] of Object.entries(FLAGS)) {
    expect(shapesOfFlag(specification), code).not.toBeNull();
  }
});

test('every country has a flag, in both languages, with the same codes', () => {
  const codesOfEnglish = COUNTRIES_OF_FLAGS.english.map((country) => country.code);
  const codesOfFrench = COUNTRIES_OF_FLAGS.french.map((country) => country.code);
  expect(codesOfFrench).toEqual(codesOfEnglish);
  for (const code of codesOfEnglish) {
    expect(FLAGS[code], code).toBeDefined();
  }
});
