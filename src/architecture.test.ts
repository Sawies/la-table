import { expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

interface Entry {
  segments: string[];
  isFolder: boolean;
}

const FOLDER_OF_SOURCES = import.meta.dir;
const MAXIMUM_LINES_OF_FILE = 300;
const NAMES_OF_CASES = [
  '00-meta',
  '01-types',
  '02-constants',
  '03-functions-pure',
  '04-functions-external',
  '05-components',
  '06-stores',
  '07-screens',
];
const CASES_OF_ENGINE = ['00-meta', '01-types', '02-constants', '03-functions-pure', '04-functions-external'];
const CASES_OF_REACT = ['05-components', '07-screens'];
const PACKAGES_OF_SCREEN = ['react', 'react-dom', 'react-dom/client', 'zustand'];
const PACKAGES_OF_APPLICATION = ['react', 'react-dom/client', 'zustand', 'zustand/middleware'];
const PACKAGES_OF_TESTS = ['bun:test', 'node:fs', 'node:path'];
const FILES_AT_ROOT_OF_SOURCES = ['index.html', 'manifest.json', 'architecture.test.ts'];
const FILES_AT_ROOT_OF_APP = ['main.tsx', 'App.tsx', 'App.css'];
const PATTERN_OF_GROUP = /^(00-shared|99-app|(0[1-9]|[1-8][0-9]|9[0-8])-group(-[a-z]+)+)$/;
const PATTERN_OF_FOLDER = /^([0-9]{2}-)?[a-z]+(-[a-z]+)*$/;
const PATTERN_OF_SCRIPT = /^([0-9]{2}-)?[a-z][A-Za-z]*(\.test)?\.ts$/;
const PATTERN_OF_COMPONENT = /^([0-9]{2}-)?[A-Z][A-Za-z]*\.tsx$/;
const PATTERN_OF_STYLE = /^([0-9]{2}-)?[A-Z][A-Za-z]*\.css$/;
const PATTERN_OF_NUMBER = /^([0-9]{2})-/;
const PATTERN_OF_IMPORT = /(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g;
const PATTERN_OF_RUNTIME_DECLARATION = /^\s*(export\s+)?(default\s+)?(const|let|var|function|class|enum)\b/m;
const PATTERN_OF_EFFECT =
  /\b(Math\.random|Date|window|document|localStorage|sessionStorage|fetch|setTimeout|setInterval|performance|navigator|crypto)\b/;
const PATTERN_OF_STATEFUL_REACT_IMPORT = /^import (?!type )[^\n]*from ["']react["'];$/m;
const ABBREVIATIONS =
  'arr btn cb cfg ctx el fn helper idx img info misc msg num obj pos props str tmp util utils val'.split(' ');

function listEntriesBelow(segmentsOfFolder: string[]): Entry[] {
  const entries: Entry[] = [];
  for (const name of readdirSync(join(FOLDER_OF_SOURCES, ...segmentsOfFolder))) {
    if (name === '.DS_Store') continue;
    const segments = [...segmentsOfFolder, name];
    const isFolder = statSync(join(FOLDER_OF_SOURCES, ...segments)).isDirectory();
    entries.push({ segments, isFolder });
    if (isFolder) entries.push(...listEntriesBelow(segments));
  }
  return entries;
}

function textOfFile(segments: string[]): string {
  return readFileSync(join(FOLDER_OF_SOURCES, ...segments), 'utf8');
}

function nameWithoutExtension(name: string): string {
  return name.replace(/^[0-9]{2}-/, '').replace(/(\.test)?\.[a-z]+$/, '');
}

function wordsOfName(name: string): string[] {
  const words: string[] = [];
  for (const word of nameWithoutExtension(name).split(/-|(?=[A-Z])/)) {
    words.push(word.toLowerCase());
  }
  return words;
}

function numberOfSegment(segment: string | undefined): number | null {
  const match = PATTERN_OF_NUMBER.exec(segment ?? '');
  if (match === null) return null;
  return Number(match[1]);
}

function importsOfText(text: string): string[] {
  const specifiers: string[] = [];
  for (const match of text.matchAll(PATTERN_OF_IMPORT)) {
    specifiers.push(match[1] ?? '');
  }
  return specifiers;
}

function isTest(segments: string[]): boolean {
  return segments.at(-1)?.endsWith('.test.ts') ?? false;
}

function isScript(entry: Entry): boolean {
  const name = entry.segments.at(-1) ?? '';
  return !entry.isFolder && (name.endsWith('.ts') || name.endsWith('.tsx'));
}

function problemOfFileInCase(segments: string[], name: string): string | null {
  const nameOfCase = segments[1] ?? '';
  if (name.endsWith('.tsx')) {
    if (!PATTERN_OF_COMPONENT.test(name)) return 'un composant React se nomme en PascalCase';
    if (!CASES_OF_REACT.includes(nameOfCase)) return 'un .tsx vit seulement dans 05-components ou 07-screens';
    return null;
  }
  if (name.endsWith('.ts')) {
    if (!PATTERN_OF_SCRIPT.test(name)) return 'un .ts se nomme en camelCase';
    return null;
  }
  if (name.endsWith('.css')) {
    if (!PATTERN_OF_STYLE.test(name)) return 'un .css porte le nom de son composant';
    const nameOfComponent = name.replace(/\.css$/, '.tsx');
    const segmentsOfComponent = [...segments.slice(0, -1), nameOfComponent];
    if (!existsSync(join(FOLDER_OF_SOURCES, ...segmentsOfComponent))) return 'un .css vit à côté de son composant';
    return null;
  }
  return 'extension inconnue';
}

function problemOfPlacement(entry: Entry): string | null {
  const name = entry.segments.at(-1) ?? '';
  const depth = entry.segments.length;
  if (depth === 1 && entry.isFolder) return PATTERN_OF_GROUP.test(name) ? null : 'nom de groupe hors carte';
  if (depth === 1) return FILES_AT_ROOT_OF_SOURCES.includes(name) ? null : 'fichier interdit à la racine de src';
  if (depth === 2 && entry.isFolder) return NAMES_OF_CASES.includes(name) ? null : 'case inconnue';
  if (depth === 2) {
    const isAllowed = entry.segments[0] === '99-app' && FILES_AT_ROOT_OF_APP.includes(name);
    return isAllowed ? null : 'un fichier vit dans une case';
  }
  if (entry.isFolder) return PATTERN_OF_FOLDER.test(name) ? null : 'un dossier se nomme en kebab-case';
  return problemOfFileInCase(entry.segments, name);
}

function problemOfNaming(entry: Entry): string | null {
  for (const word of wordsOfName(entry.segments.at(-1) ?? '')) {
    if (ABBREVIATIONS.includes(word)) return `abréviation « ${word} »`;
  }
  return null;
}

function isImportGoingDown(segmentsOfImporter: string[], segmentsOfTarget: string[]): boolean {
  let indexOfSplit = 0;
  while (segmentsOfImporter[indexOfSplit] === segmentsOfTarget[indexOfSplit]) {
    indexOfSplit += 1;
  }
  if (segmentsOfImporter.slice(0, indexOfSplit).includes('01-types')) return true;
  const isImporterAtRootOfGroup = segmentsOfImporter.length === 2 && indexOfSplit === 1;
  if (isImporterAtRootOfGroup) return segmentsOfTarget[1] !== 'main.tsx';
  const numberOfImporter = numberOfSegment(segmentsOfImporter[indexOfSplit]);
  const numberOfTarget = numberOfSegment(segmentsOfTarget[indexOfSplit]);
  if (numberOfImporter === null || numberOfTarget === null) return false;
  return numberOfTarget < numberOfImporter;
}

function problemOfAliasImport(segmentsOfImporter: string[], specifier: string): string | null {
  if (!specifier.endsWith('.ts') && !specifier.endsWith('.tsx')) return 'un import finit par .ts ou .tsx';
  const segmentsOfTarget = specifier.slice(2).split('/');
  if (!existsSync(join(FOLDER_OF_SOURCES, ...segmentsOfTarget))) return 'fichier introuvable';
  if (isTest(segmentsOfImporter)) return null;
  return isImportGoingDown(segmentsOfImporter, segmentsOfTarget) ? null : 'import qui remonte la carte';
}

function problemOfImport(segmentsOfImporter: string[], specifier: string): string | null {
  if (specifier.startsWith('@/')) return problemOfAliasImport(segmentsOfImporter, specifier);
  if (specifier.startsWith('.')) {
    const styleOfImporter = './' + nameWithoutExtension(segmentsOfImporter.at(-1) ?? '') + '.css';
    return specifier === styleOfImporter ? null : 'chemin relatif interdit : @/ depuis src';
  }
  if (isTest(segmentsOfImporter)) return PACKAGES_OF_TESTS.includes(specifier) ? null : 'paquet hors liste';
  return PACKAGES_OF_APPLICATION.includes(specifier) ? null : 'paquet hors liste';
}

function problemOfCase(segments: string[], text: string): string | null {
  const nameOfCase = segments[1] ?? '';
  const specifiers = importsOfText(text);
  if (CASES_OF_ENGINE.includes(nameOfCase)) {
    for (const specifier of specifiers) {
      if (PACKAGES_OF_SCREEN.includes(specifier)) return `le moteur n'importe jamais ${specifier}`;
    }
  }
  if (nameOfCase === '01-types' && PATTERN_OF_RUNTIME_DECLARATION.test(text))
    return '01-types ne contient que des types';
  if (nameOfCase === '03-functions-pure' && PATTERN_OF_EFFECT.test(text)) return 'effet dans une fonction pure';
  if (nameOfCase === '05-components') {
    if (specifiers.includes('zustand')) return 'un composant ne lit aucun store';
    if (PATTERN_OF_STATEFUL_REACT_IMPORT.test(text)) return 'un composant est sans état : import type seulement';
  }
  return null;
}

function listProblems(check: (entry: Entry) => string | null): string[] {
  const problems: string[] = [];
  for (const entry of listEntriesBelow([])) {
    const problem = check(entry);
    if (problem !== null) problems.push(`src/${entry.segments.join('/')} : ${problem}`);
  }
  return problems;
}

test('chaque dossier et chaque fichier sont à leur place', () => {
  expect(listProblems(problemOfPlacement)).toEqual([]);
});

test('aucun nom ne contient une abréviation', () => {
  expect(listProblems(problemOfNaming)).toEqual([]);
});

test('chaque import descend la carte', () => {
  const problems: string[] = [];
  for (const entry of listEntriesBelow([])) {
    if (!isScript(entry)) continue;
    for (const specifier of importsOfText(textOfFile(entry.segments))) {
      const problem = problemOfImport(entry.segments, specifier);
      if (problem !== null) problems.push(`src/${entry.segments.join('/')} → ${specifier} : ${problem}`);
    }
  }
  expect(problems).toEqual([]);
});

test('chaque case tient sa promesse', () => {
  const problems: string[] = [];
  for (const entry of listEntriesBelow([])) {
    if (!isScript(entry) || entry.segments.length < 3) continue;
    const problem = problemOfCase(entry.segments, textOfFile(entry.segments));
    if (problem !== null) problems.push(`src/${entry.segments.join('/')} : ${problem}`);
  }
  expect(problems).toEqual([]);
});

test(`aucun fichier ne dépasse ${MAXIMUM_LINES_OF_FILE} lignes`, () => {
  const problems: string[] = [];
  for (const entry of listEntriesBelow([])) {
    if (entry.isFolder) continue;
    const countOfLines = textOfFile(entry.segments).split('\n').length;
    if (countOfLines > MAXIMUM_LINES_OF_FILE) problems.push(`src/${entry.segments.join('/')} : ${countOfLines} lignes`);
  }
  expect(problems).toEqual([]);
});
