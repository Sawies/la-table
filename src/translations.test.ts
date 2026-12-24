import { expect, test } from 'bun:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LANGUAGES } from '@/00_shared/02_constants/languages.ts';
import { countOfLettersOfLongestPart } from '@/00_shared/03_functions_pure/countOfLettersOfLongestPart.ts';

const FOLDER_OF_SOURCES = import.meta.dir;
const LONGEST_NAME_OF_A_CARD = 24;
const LONGEST_WORD_OF_A_NAME = 11;
const SHORTEST_DESCRIPTION_OF_A_CARD = 30;
const LONGEST_DESCRIPTION_OF_A_CARD = 40;

interface TextsOfCard {
  name: string;
  description: string;
}

function namesOfFilesOfLanguages(): string[] {
  const names: string[] = [];
  for (const language of LANGUAGES) {
    names.push(language + '.json');
  }
  return names;
}

const FILES_OF_LANGUAGES = namesOfFilesOfLanguages();

function listFoldersBelow(folder: string): string[] {
  const folders: string[] = [];
  for (const name of readdirSync(join(FOLDER_OF_SOURCES, folder))) {
    const path = join(folder, name);
    if (!statSync(join(FOLDER_OF_SOURCES, path)).isDirectory()) continue;
    folders.push(path, ...listFoldersBelow(path));
  }
  return folders;
}

function isFolderOfTranslations(names: string[]): boolean {
  for (const name of names) {
    if (FILES_OF_LANGUAGES.includes(name)) return true;
  }
  return false;
}

function shapeOf(value: unknown): string {
  if (Array.isArray(value)) return 'a list';
  if (typeof value === 'object' && value !== null) return Object.keys(value).sort().join(', ');
  return typeof value;
}

function listProblemsOfList(items: unknown[]): string[] {
  if (items.length === 0) return ['an empty list'];
  const problems: string[] = [];
  const seenItems = new Set<string>();
  for (const item of items) {
    const text = JSON.stringify(item);
    if (item === '') problems.push('an empty word');
    if (seenItems.has(text)) problems.push(`${text} twice`);
    seenItems.add(text);
  }
  return problems;
}

function listProblemsOfFolder(folder: string, names: string[]): string[] {
  const problems: string[] = [];
  for (const name of names) {
    if (!FILES_OF_LANGUAGES.includes(name)) problems.push(`${name}: only one file per language lives here`);
  }
  let shapeOfReference: string | null = null;
  for (const name of FILES_OF_LANGUAGES) {
    if (!names.includes(name)) {
      problems.push(`${name} is missing`);
      continue;
    }
    const value: unknown = JSON.parse(readFileSync(join(FOLDER_OF_SOURCES, folder, name), 'utf8'));
    shapeOfReference ??= shapeOf(value);
    if (shapeOf(value) !== shapeOfReference) problems.push(`${name} does not have the same keys`);
    if (!Array.isArray(value)) continue;
    for (const problem of listProblemsOfList(value)) {
      problems.push(`${name}: ${problem}`);
    }
  }
  return problems;
}

function hasTextsOfCard(value: object): value is TextsOfCard {
  if (!('name' in value) || !('description' in value)) return false;
  return typeof value.name === 'string' && typeof value.description === 'string';
}

function cardsIn(value: unknown): TextsOfCard[] {
  if (typeof value !== 'object' || value === null) return [];
  const cards: TextsOfCard[] = [];
  if (hasTextsOfCard(value)) cards.push(value);
  for (const child of Object.values(value)) {
    cards.push(...cardsIn(child));
  }
  return cards;
}

function listProblemsOfCard({ name, description }: TextsOfCard): string[] {
  const problems: string[] = [];
  if (name.length > LONGEST_NAME_OF_A_CARD) problems.push(`"${name}" is longer than two lines`);
  if (countOfLettersOfLongestPart(name) > LONGEST_WORD_OF_A_NAME) problems.push(`"${name}" has a word too wide`);
  if (description.length < SHORTEST_DESCRIPTION_OF_A_CARD) problems.push(`"${description}" leaves a line empty`);
  if (description.length > LONGEST_DESCRIPTION_OF_A_CARD) problems.push(`"${description}" is longer than two lines`);
  return problems;
}

test('every card of a game fills its two lines, so that all of them have the same size', () => {
  const problems: string[] = [];
  let countOfCards = 0;
  for (const folder of listFoldersBelow('')) {
    const names = readdirSync(join(FOLDER_OF_SOURCES, folder));
    if (!isFolderOfTranslations(names)) continue;
    for (const name of FILES_OF_LANGUAGES) {
      const value: unknown = JSON.parse(readFileSync(join(FOLDER_OF_SOURCES, folder, name), 'utf8'));
      for (const card of cardsIn(value)) {
        countOfCards += 1;
        for (const problem of listProblemsOfCard(card)) problems.push(`src/${folder}/${name}: ${problem}`);
      }
    }
  }
  expect(problems).toEqual([]);
  expect(countOfCards).toBeGreaterThan(0);
});

test('every folder of translations has one file per language, with the same keys and no repeated word', () => {
  const problems: string[] = [];
  for (const folder of listFoldersBelow('')) {
    const names = readdirSync(join(FOLDER_OF_SOURCES, folder));
    if (!isFolderOfTranslations(names)) continue;
    for (const problem of listProblemsOfFolder(folder, names)) {
      problems.push(`src/${folder}/${problem}`);
    }
  }
  expect(problems).toEqual([]);
});
