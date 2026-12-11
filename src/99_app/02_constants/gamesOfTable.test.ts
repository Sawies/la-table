import { expect, test } from 'bun:test';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { GAMES_OF_TABLE } from '@/99_app/02_constants/gamesOfTable.ts';

test('every option of every game has a label and one text per value, in every language', () => {
  for (const game of GAMES_OF_TABLE) {
    for (const language of LANGUAGES) {
      for (const option of game.options) {
        const textsOfOption = game.texts[language].options[option.id];
        expect(textsOfOption?.label.length).toBeGreaterThan(0);
        expect(textsOfOption?.values.length).toBe(option.values.length);
      }
    }
  }
});

test('the default value of an option is one of its values', () => {
  for (const game of GAMES_OF_TABLE) {
    for (const option of game.options) {
      expect(option.values).toContain(option.defaultValue);
    }
  }
});
