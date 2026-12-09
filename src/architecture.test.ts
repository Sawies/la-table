import { expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

interface Entry {
  path: string[];
  isFolder: boolean;
}

const FOLDER_OF_SOURCES = import.meta.dir;
const MAXIMUM_LINES_OF_FILE = 300;

const CASES = [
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

const FILES_AT_ROOT_OF_SOURCES = ['index.html', 'manifest.json', 'architecture.test.ts'];
const FILES_AT_ROOT_OF_APP = ['main.tsx'];

const EXTENSIONS_OF_ASSETS = ['svg', 'png', 'webp', 'ttf', 'woff2', 'mp3', 'ogg'];
const EXTENSIONS_OF_IMPORTS = ['ts', 'tsx', 'css', 'json', ...EXTENSIONS_OF_ASSETS];

const PACKAGES_OF_SCREEN = ['react', 'react-dom/client', 'zustand'];
const PACKAGES_OF_APPLICATION = ['react', 'react-dom/client', 'zustand', 'zustand/middleware'];
const PACKAGES_OF_TESTS = ['bun:test', 'node:fs', 'node:path'];

const ABBREVIATIONS =
  'arr btn cb cfg ctx el fn helper idx img info misc msg num obj pos props str tmp util utils val'.split(' ');

const NAME_OF_GROUP = /^[0-9]{2}-[a-z]+(-[a-z]+)*$/;
const NAME_IN_KEBAB_CASE = /^([0-9]{2}-)?[a-z0-9]+(-[a-z0-9]+)*$/;
const NAME_IN_CAMEL_CASE = /^([0-9]{2}-)?[a-z][A-Za-z0-9]*$/;
const NAME_IN_PASCAL_CASE = /^([0-9]{2}-)?[A-Z][A-Za-z0-9]*$/;
const NUMBER_OF_NAME = /^([0-9]{2})-/;

const IMPORT = /(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g;
const CODE_THAT_RUNS = /^\s*(export\s+)?(default\s+)?(const|let|var|function|class|enum)\b/m;
const EFFECT =
  /\b(Math\.random|Date|window|document|localStorage|sessionStorage|fetch|setTimeout|setInterval|performance|navigator|crypto)\b/;
const REACT_WITH_STATE = /^import (?!type )[^\n]*from ["']react["'];$/m;

function listEntriesBelow(folder: string[]): Entry[] {
  const entries: Entry[] = [];
  for (const name of readdirSync(join(FOLDER_OF_SOURCES, ...folder))) {
    if (name === '.DS_Store') continue;
    const path = [...folder, name];
    const isFolder = statSync(join(FOLDER_OF_SOURCES, ...path)).isDirectory();
    entries.push({ path, isFolder });
    if (isFolder) entries.push(...listEntriesBelow(path));
  }
  return entries;
}

function exists(path: string[]): boolean {
  return existsSync(join(FOLDER_OF_SOURCES, ...path));
}

function textOf(path: string[]): string {
  return readFileSync(join(FOLDER_OF_SOURCES, ...path), 'utf8');
}

function nameOf(path: string[]): string {
  return path.at(-1) ?? '';
}

function stemOf(name: string): string {
  return name.split('.')[0] ?? '';
}

function extensionOf(name: string): string {
  return name.slice(name.indexOf('.') + 1);
}

function numberOf(name: string | undefined): number | null {
  const match = NUMBER_OF_NAME.exec(name ?? '');
  if (match === null) return null;
  return Number(match[1]);
}

function isTest(path: string[]): boolean {
  return extensionOf(nameOf(path)) === 'test.ts';
}

function isScript(entry: Entry): boolean {
  const extension = extensionOf(nameOf(entry.path));
  return !entry.isFolder && (extension === 'ts' || extension === 'tsx' || extension === 'test.ts');
}

function importsOf(text: string): string[] {
  const imports: string[] = [];
  for (const match of text.matchAll(IMPORT)) {
    imports.push(match[1] ?? '');
  }
  return imports;
}

function problemOfStyle(path: string[], stem: string): string | null {
  if (path.at(-2) === 'styles') return NAME_IN_CAMEL_CASE.test(stem) ? null : 'un style global se nomme en camelCase';
  if (!NAME_IN_PASCAL_CASE.test(stem)) return 'un .css porte le nom de son composant';
  const component = [...path.slice(0, -1), stem + '.tsx'];
  return exists(component) ? null : 'un .css vit à côté de son composant, ou dans styles/';
}

function problemOfAsset(path: string[], stem: string): string | null {
  if (!path.includes('assets')) return 'une image, une police ou un son vit dans un dossier assets/';
  return NAME_IN_KEBAB_CASE.test(stem) ? null : 'un asset se nomme en kebab-case';
}

function problemOfFileInCase(path: string[]): string | null {
  const name = nameOf(path);
  const stem = stemOf(name);
  const extension = extensionOf(name);
  const nameOfCase = path[1] ?? '';
  if (extension === 'tsx') {
    if (!NAME_IN_PASCAL_CASE.test(stem)) return 'un composant React se nomme en PascalCase';
    return CASES_OF_REACT.includes(nameOfCase) ? null : 'un .tsx vit seulement dans 05-components ou 07-screens';
  }
  if (extension === 'ts' || extension === 'test.ts') {
    return NAME_IN_CAMEL_CASE.test(stem) ? null : 'un .ts se nomme en camelCase';
  }
  if (extension === 'd.ts') {
    return nameOfCase === '01-types' && NAME_IN_CAMEL_CASE.test(stem) ? null : 'un .d.ts vit dans 01-types';
  }
  if (extension === 'json') {
    return nameOfCase === '02-constants' && NAME_IN_CAMEL_CASE.test(stem) ? null : 'un .json vit dans 02-constants';
  }
  if (extension === 'css') return problemOfStyle(path, stem);
  if (EXTENSIONS_OF_ASSETS.includes(extension)) return problemOfAsset(path, stem);
  return 'extension inconnue';
}

function problemOfPlace(entry: Entry): string | null {
  const name = nameOf(entry.path);
  const depth = entry.path.length;
  if (depth === 1 && entry.isFolder) return NAME_OF_GROUP.test(name) ? null : 'un groupe se nomme NN-nom';
  if (depth === 1) return FILES_AT_ROOT_OF_SOURCES.includes(name) ? null : 'fichier interdit à la racine de src';
  if (depth === 2 && entry.isFolder) return CASES.includes(name) ? null : 'case inconnue';
  if (depth === 2) {
    const isFileOfApp = entry.path[0] === '99-app' && FILES_AT_ROOT_OF_APP.includes(name);
    return isFileOfApp ? null : 'un fichier vit dans une case';
  }
  if (entry.isFolder) return NAME_IN_KEBAB_CASE.test(name) ? null : 'un dossier se nomme en kebab-case';
  return problemOfFileInCase(entry.path);
}

function problemOfName(entry: Entry): string | null {
  const words = stemOf(nameOf(entry.path))
    .replace(NUMBER_OF_NAME, '')
    .split(/-|(?=[A-Z])/);
  for (const word of words) {
    if (ABBREVIATIONS.includes(word.toLowerCase())) return `abréviation « ${word} »`;
  }
  return null;
}

function isGoingDown(importer: string[], target: string[]): boolean {
  let indexOfFork = 0;
  while (importer[indexOfFork] === target[indexOfFork]) {
    indexOfFork += 1;
  }
  const numberOfImporter = numberOf(importer[indexOfFork]);
  const numberOfTarget = numberOf(target[indexOfFork]);
  const isInsideTheSameCase = indexOfFork >= 2;
  if (isInsideTheSameCase) return true;
  const isImporterAtRootOfGroup = indexOfFork === 1 && numberOfImporter === null;
  if (isImporterAtRootOfGroup) return true;
  if (numberOfImporter === null || numberOfTarget === null) return false;
  return numberOfTarget < numberOfImporter;
}

function problemOfImportInsideSources(importer: string[], target: string[]): string | null {
  if (!EXTENSIONS_OF_IMPORTS.includes(extensionOf(nameOf(target)))) return 'un import finit par son extension';
  if (!exists(target)) return 'fichier introuvable';
  if (isTest(importer)) return null;
  return isGoingDown(importer, target) ? null : 'import qui remonte la carte';
}

function problemOfImport(importer: string[], specifier: string): string | null {
  if (specifier.startsWith('@/')) return problemOfImportInsideSources(importer, specifier.slice(2).split('/'));
  if (specifier.startsWith('.')) {
    const styleOfComponent = './' + stemOf(nameOf(importer)) + '.css';
    return specifier === styleOfComponent ? null : 'chemin relatif interdit : @/ depuis src';
  }
  const packages = isTest(importer) ? PACKAGES_OF_TESTS : PACKAGES_OF_APPLICATION;
  return packages.includes(specifier) ? null : 'paquet hors liste';
}

function problemOfPromise(path: string[]): string | null {
  const text = textOf(path);
  const nameOfCase = path[1] ?? '';
  const imports = importsOf(text);
  if (CASES_OF_ENGINE.includes(nameOfCase)) {
    for (const specifier of imports) {
      if (PACKAGES_OF_SCREEN.includes(specifier)) return `le moteur n'importe jamais ${specifier}`;
    }
  }
  if (nameOfCase === '01-types' && CODE_THAT_RUNS.test(text)) return '01-types ne contient que des types';
  if (nameOfCase === '03-functions-pure' && EFFECT.test(text)) return 'effet dans une fonction pure';
  if (nameOfCase === '05-components' && imports.includes('zustand')) return 'un composant ne lit aucun store';
  if (nameOfCase === '05-components' && REACT_WITH_STATE.test(text)) return 'un composant est sans état';
  return null;
}

function listProblemsOfEntry(entry: Entry): string[] {
  const problems: string[] = [];
  const place = problemOfPlace(entry);
  const name = problemOfName(entry);
  if (place !== null) problems.push(place);
  if (name !== null) problems.push(name);
  const isAsset = EXTENSIONS_OF_ASSETS.includes(extensionOf(nameOf(entry.path)));
  if (entry.isFolder || isAsset) return problems;
  if (textOf(entry.path).split('\n').length > MAXIMUM_LINES_OF_FILE) {
    problems.push(`plus de ${MAXIMUM_LINES_OF_FILE} lignes`);
  }
  if (!isScript(entry)) return problems;
  for (const specifier of importsOf(textOf(entry.path))) {
    const problem = problemOfImport(entry.path, specifier);
    if (problem !== null) problems.push(`${specifier} : ${problem}`);
  }
  const promise = entry.path.length > 2 ? problemOfPromise(entry.path) : null;
  if (promise !== null) problems.push(promise);
  return problems;
}

test('00-shared a toutes ses cases, même vides', () => {
  const missingCases: string[] = [];
  for (const nameOfCase of CASES) {
    if (!exists(['00-shared', nameOfCase])) missingCases.push(nameOfCase);
  }
  expect(missingCases).toEqual([]);
});

test('chaque fichier respecte la carte du code', () => {
  const problems: string[] = [];
  for (const entry of listEntriesBelow([])) {
    for (const problem of listProblemsOfEntry(entry)) {
      problems.push(`src/${entry.path.join('/')} : ${problem}`);
    }
  }
  expect(problems).toEqual([]);
});
