import { expect, test } from 'bun:test';
import type { OptionOfGame } from '@/00_shared/01_types/optionOfGame.ts';
import {
  labelsOfOptionsChosen,
  optionsThatMatter,
  valuesOfOptionsCompleted,
} from '@/00_shared/03_functions_pure/optionsOfGame.ts';

const OPTIONS: OptionOfGame[] = [
  { id: 'minutes', values: [3, 5, 10], defaultValue: 5 },
  { id: 'isHard', values: [0, 1], defaultValue: 0 },
];

test('nothing saved gives the default values', () => {
  expect(valuesOfOptionsCompleted(OPTIONS, undefined)).toEqual({ minutes: 5, isHard: 0 });
});

test('a saved value that is allowed is kept', () => {
  expect(valuesOfOptionsCompleted(OPTIONS, { minutes: 10, isHard: 1 })).toEqual({ minutes: 10, isHard: 1 });
});

test('a saved value that is not allowed falls back to the default', () => {
  expect(valuesOfOptionsCompleted(OPTIONS, { minutes: 7 })).toEqual({ minutes: 5, isHard: 0 });
});

test('each chosen value gives its label', () => {
  const texts = {
    minutes: { label: 'Time', values: ['3 min', '5 min', '10 min'] },
    isHard: { label: 'Hard', values: ['No', 'Yes'] },
  };
  expect(labelsOfOptionsChosen(OPTIONS, texts, { minutes: 10, isHard: 1 })).toEqual({
    minutes: '10 min',
    isHard: 'Yes',
  });
});

test('an option that depends on another one shows only when it matters', () => {
  const hints: OptionOfGame = { id: 'hints', values: [0, 1], defaultValue: 0, onlyWhen: { id: 'isHard', value: 1 } };
  const options = [...OPTIONS, hints];
  expect(optionsThatMatter(options, { minutes: 5, isHard: 0, hints: 0 })).toEqual(OPTIONS);
  expect(optionsThatMatter(options, { minutes: 5, isHard: 1, hints: 0 })).toEqual(options);
});
