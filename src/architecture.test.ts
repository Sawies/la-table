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
  '00_meta',
  '01_types',
  '02_constants',
  '03_functions_pure',
  '04_functions_external',
  '05_components',
  '06_stores',
  '07_screens',
];
const CASES_OF_ENGINE = ['00_meta', '01_types', '02_constants', '03_functions_pure', '04_functions_external'];
const CASES_OF_REACT = ['05_components', '07_screens'];

const FILES_AT_ROOT_OF_SOURCES = ['index.html', 'manifest.json', 'architecture.test.ts', 'translations.test.ts'];
const FILES_AT_ROOT_OF_APP = ['main.tsx'];

const EXTENSIONS_OF_ASSETS = ['svg', 'png', 'webp', 'ttf', 'woff2', 'mp3', 'ogg'];
const EXTENSIONS_OF_IMPORTS = ['ts', 'tsx', 'css', 'json', ...EXTENSIONS_OF_ASSETS];

const PACKAGES_OF_SCREEN = ['react', 'react-dom/client', 'zustand'];
const PACKAGES_OF_APPLICATION = ['react', 'react-dom/client', 'zustand', 'zustand/middleware'];
const PACKAGES_OF_TESTS = ['bun:test', 'node:fs', 'node:path'];

const ABBREVIATIONS =
  'arr btn cb cfg ctx el fn helper idx img info misc msg num obj pos props str tmp util utils val'.split(' ');

const NAME_OF_GROUP = /^[0-9]{2}_[a-z]+(_[a-z]+)*$/;
const NAME_IN_SNAKE_CASE = /^[a-z0-9]+(_[a-z0-9]+)*$/;
const NAME_IN_CAMEL_CASE = /^[a-z][A-Za-z0-9]*$/;
const NAME_IN_PASCAL_CASE = /^[A-Z][A-Za-z0-9]*$/;
const NUMBER_OF_NAME = /^([0-9]{2})_/;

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
  if (path.at(-2) === 'styles') return NAME_IN_CAMEL_CASE.test(stem) ? null : 'a global style is named in camelCase';
  if (!NAME_IN_PASCAL_CASE.test(stem)) return 'a .css file carries the name of its component';
  const component = [...path.slice(0, -1), stem + '.tsx'];
  return exists(component) ? null : 'a .css file lives next to its component, or in styles/';
}

function problemOfAsset(path: string[], stem: string): string | null {
  if (!path.includes('assets')) return 'a picture, a font or a sound lives in an assets/ folder';
  return NAME_IN_SNAKE_CASE.test(stem) ? null : 'an asset is named in snake_case';
}

function problemOfFileInCase(path: string[]): string | null {
  const name = nameOf(path);
  const stem = stemOf(name);
  const extension = extensionOf(name);
  const nameOfCase = path[1] ?? '';
  if (extension === 'tsx') {
    if (!NAME_IN_PASCAL_CASE.test(stem)) return 'a React component is named in PascalCase';
    return CASES_OF_REACT.includes(nameOfCase) ? null : 'a .tsx file lives only in 05_components or 07_screens';
  }
  if (extension === 'ts' || extension === 'test.ts') {
    return NAME_IN_CAMEL_CASE.test(stem) ? null : 'a .ts file is named in camelCase';
  }
  if (extension === 'd.ts') {
    return nameOfCase === '01_types' && NAME_IN_CAMEL_CASE.test(stem) ? null : 'a .d.ts file lives in 01_types';
  }
  if (extension === 'json') {
    return nameOfCase === '02_constants' && NAME_IN_CAMEL_CASE.test(stem) ? null : 'a .json file lives in 02_constants';
  }
  if (extension === 'css') return problemOfStyle(path, stem);
  if (EXTENSIONS_OF_ASSETS.includes(extension)) return problemOfAsset(path, stem);
  return 'unknown extension';
}

function problemOfPlace(entry: Entry): string | null {
  const name = nameOf(entry.path);
  const depth = entry.path.length;
  if (depth === 1 && entry.isFolder) return NAME_OF_GROUP.test(name) ? null : 'a group is named NN_name in snake_case';
  if (depth === 1) return FILES_AT_ROOT_OF_SOURCES.includes(name) ? null : 'file not allowed at the root of src';
  if (depth === 2 && entry.isFolder) return CASES.includes(name) ? null : 'unknown case';
  if (depth === 2) {
    const isFileOfApp = entry.path[0] === '99_app' && FILES_AT_ROOT_OF_APP.includes(name);
    return isFileOfApp ? null : 'a file lives inside a case';
  }
  if (entry.isFolder) return NAME_IN_SNAKE_CASE.test(name) ? null : 'a folder is named in snake_case';
  return problemOfFileInCase(entry.path);
}

function problemOfName(entry: Entry): string | null {
  const words = stemOf(nameOf(entry.path))
    .replace(NUMBER_OF_NAME, '')
    .split(/-|_|(?=[A-Z])/);
  for (const word of words) {
    if (ABBREVIATIONS.includes(word.toLowerCase())) return `abbreviation "${word}"`;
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
  if (!EXTENSIONS_OF_IMPORTS.includes(extensionOf(nameOf(target)))) return 'an import ends with its extension';
  if (!exists(target)) return 'file not found';
  if (isTest(importer)) return null;
  return isGoingDown(importer, target) ? null : 'import going up the map';
}

function problemOfImport(importer: string[], specifier: string): string | null {
  if (specifier.startsWith('@/')) return problemOfImportInsideSources(importer, specifier.slice(2).split('/'));
  if (specifier.startsWith('.')) {
    const styleOfComponent = './' + stemOf(nameOf(importer)) + '.css';
    return specifier === styleOfComponent ? null : 'relative path not allowed: use @/ from src';
  }
  const packages = isTest(importer) ? PACKAGES_OF_TESTS : PACKAGES_OF_APPLICATION;
  return packages.includes(specifier) ? null : 'package not in the list';
}

function problemOfPromise(path: string[]): string | null {
  const text = textOf(path);
  const nameOfCase = path[1] ?? '';
  const imports = importsOf(text);
  if (CASES_OF_ENGINE.includes(nameOfCase)) {
    for (const specifier of imports) {
      if (PACKAGES_OF_SCREEN.includes(specifier)) return `the engine never imports ${specifier}`;
    }
  }
  if (nameOfCase === '01_types' && CODE_THAT_RUNS.test(text)) return '01_types holds only types';
  if (nameOfCase === '03_functions_pure' && EFFECT.test(text)) return 'effect inside a pure function';
  if (nameOfCase === '05_components' && imports.includes('zustand')) return 'a component reads no store';
  if (nameOfCase === '05_components' && REACT_WITH_STATE.test(text)) return 'a component has no state';
  return null;
}

function isListOfLanguage(path: string[]): boolean {
  const folder = path[path.length - 2] ?? '';
  return path[path.length - 3] === '02_constants' && folder !== 'texts' && nameOf(path).endsWith('.json');
}

function listProblemsOfEntry(entry: Entry): string[] {
  const problems: string[] = [];
  const place = problemOfPlace(entry);
  const name = problemOfName(entry);
  if (place !== null) problems.push(place);
  if (name !== null) problems.push(name);
  const isAsset = EXTENSIONS_OF_ASSETS.includes(extensionOf(nameOf(entry.path)));
  if (entry.isFolder || isAsset) return problems;
  if (!isListOfLanguage(entry.path) && textOf(entry.path).split('\n').length > MAXIMUM_LINES_OF_FILE) {
    problems.push(`more than ${MAXIMUM_LINES_OF_FILE} lines`);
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

test('00_shared has all its cases, even empty ones', () => {
  const missingCases: string[] = [];
  for (const nameOfCase of CASES) {
    if (!exists(['00_shared', nameOfCase])) missingCases.push(nameOfCase);
  }
  expect(missingCases).toEqual([]);
});

test('every file follows the map of the code', () => {
  const problems: string[] = [];
  for (const entry of listEntriesBelow([])) {
    for (const problem of listProblemsOfEntry(entry)) {
      problems.push(`src/${entry.path.join('/')} : ${problem}`);
    }
  }
  expect(problems).toEqual([]);
});
