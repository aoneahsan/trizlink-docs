import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { NOT_PAGES } from '../doc-pages.ts';
import { SOURCE } from '../languages.ts';
import { englishProduct, englishWords, ownWords, WORD_FILES, wordsPath, type Words } from '../words.ts';

/**
 * The files a language has under `i18n/<code>/`, and the English ones each of them is written from. Docusaurus names its
 * own texts itself (`write-translations`), so a word added to a page's code is asked for without a list kept by hand.
 */

const SITE_DIR = fileURLToPath(new URL('../../..', import.meta.url));
const site = createRequire(import.meta.url);

/** Texts by name: a message's id, or a place in a file of words such as `sections[0].heading`. */
export type Texts = ReadonlyMap<string, string>;

/** A page's two files, from the site's root. */
export interface Page {
  /** Its path inside its folder, as a reader of the repository names it: `features/analytics.md`. */
  readonly name: string;
  readonly english: string;
  readonly own: string;
}

const PAGE_FOLDERS = [
  { english: 'docs', own: 'docusaurus-plugin-content-docs/current', leave: NOT_PAGES },
  { english: 'blog', own: 'docusaurus-plugin-content-blog', leave: ['**/_*.{md,mdx}', '**/_*/**'] },
] as const;

/** A text file of the repository, from the site's root. */
export const textOf = (file: string): string => readFileSync(join(SITE_DIR, file), 'utf8').replaceAll('\r\n', '\n');
export const isThere = (file: string): boolean => existsSync(join(SITE_DIR, file));

async function markdownIn(folder: string, leave: readonly string[]): Promise<string[]> {
  if (!isThere(folder)) return [];
  const { Globby } = site('@docusaurus/utils') as { Globby: (patterns: string[], options: object) => Promise<string[]> };
  return (await Globby(['**/*.{md,mdx}'], { cwd: join(SITE_DIR, folder), ignore: [...leave] })).sort();
}

/**
 * The pages written in Markdown.
 *
 * @param code - a language
 * @returns every English page with the file this language has or should have for it, and the files it has for no page
 */
export async function pagesOf(code: string): Promise<{ pages: Page[]; strangers: string[] }> {
  const found = await Promise.all(PAGE_FOLDERS.map(async ({ english, own, leave }) => {
    const folder = `i18n/${code}/${own}`;
    const [source, mine] = await Promise.all([markdownIn(english, leave), markdownIn(folder, [])]);
    return {
      pages: source.map((name) => ({ name, english: `${english}/${name}`, own: `${folder}/${name}` })),
      strangers: mine.filter((name) => !source.includes(name)).map((name) => `${folder}/${name}`),
    };
  }));
  return { pages: found.flatMap(({ pages }) => pages), strangers: found.flatMap(({ strangers }) => strangers) };
}

/** Runs Docusaurus' own command that writes down every text of the theme, of the site's settings and of its code. */
function writeTranslations(code: string, folder?: string): void {
  const command = join(dirname(site.resolve('@docusaurus/core/package.json')), 'bin/docusaurus.mjs');
  const run = spawnSync(process.execPath, [command, 'write-translations', '--locale', code], {
    cwd: SITE_DIR, encoding: 'utf8', env: { ...process.env, ...(folder === undefined ? {} : { LANGUAGES_FOLDER: folder }) },
  });
  if (run.status !== 0) throw new Error(`docusaurus write-translations stopped:\n${run.stdout}${run.stderr}`);
}

/** Reads a JSON file, or says in one line which one can't be read and where: people write these by hand. */
function json<T>(file: string): T {
  try {
    return JSON.parse(readFileSync(file, 'utf8')) as T;
  } catch (error) {
    throw new Error(`can't be read: ${(error as Error).message.replace(/ in JSON at position \d+/, '')}`);
  }
}

/** A text Docusaurus writes down and this site shows nowhere: these docs have one version. */
const SHOWN_NOWHERE = 'version.label';

const messagesIn = (file: string): Texts => new Map(
  Object.entries(json<Record<string, { message?: unknown } | null>>(file)).filter(([id]) => id !== SHOWN_NOWHERE)
    .map(([id, entry]) => [id, typeof entry?.message === 'string' ? entry.message : '']),
);

function textsIn(words: Words | undefined, place = ''): [string, string][] {
  if (words === undefined) return [];
  if (typeof words === 'string') return [[place, words]];
  if (Array.isArray(words)) return words.flatMap((item: Words, i) => textsIn(item, `${place}[${i}]`));
  return Object.entries(words).flatMap(([name, item]) => textsIn(item as Words, place === '' ? name : `${place}.${name}`));
}

/** The names of our own files of words: three, and one for each product's page. */
const wordNames = (): string[] =>
  [...WORD_FILES, ...readdirSync(join(SITE_DIR, 'src/data/ecosystem-pages/en')).sort().map((file) => `ecosystem/${file.replace(/\.json$/, '')}`)];
const englishOf = (name: string): Words =>
  (name.startsWith('ecosystem/') ? englishProduct(name.slice('ecosystem/'.length)) : englishWords(name as (typeof WORD_FILES)[number])) as Words;

/**
 * The English texts of every JSON file a language has. Takes some seconds: Docusaurus reads the site's code for it.
 *
 * @returns the texts under the file's path inside a language's folder, `code.json` first
 */
export function englishTexts(): Map<string, Texts> {
  const folder = mkdtempSync(join(tmpdir(), 'trizlink-docs-'));
  try {
    cpSync(join(SITE_DIR, 'i18n', SOURCE), join(folder, SOURCE), { recursive: true });
    writeTranslations(SOURCE, folder);
    const files = readdirSync(join(folder, SOURCE), { recursive: true, encoding: 'utf8' }).map((file) => file.replaceAll('\\', '/')).filter((file) => file.endsWith('.json'));
    return new Map([
      ...files.sort().map((file): [string, Texts] => [file, messagesIn(join(folder, SOURCE, file))]),
      ...wordNames().map((name): [string, Texts] => [`words/${name}.json`, new Map(textsIn(englishOf(name)))]),
    ]);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

/** What a language has in one of these files, nothing while it has no such file. Throws on a file that can't be read. */
export function ownTexts(code: string, file: string): Texts {
  const path = join(SITE_DIR, 'i18n', code, file);
  if (!existsSync(path)) return new Map();
  return file.startsWith('words/') ? new Map(textsIn(json<Words>(path))) : messagesIn(path);
}

/** The language's own list of words that are the same in English: nothing else can tell them from English left over. */
export const SAME_LIST = 'same-as-english.json';

/** The words in that list, none while there is no list. Throws on a file that can't be read. */
export function sameList(code: string): readonly string[] {
  const path = join(SITE_DIR, 'i18n', code, SAME_LIST);
  const words = existsSync(path) ? json<unknown>(path) : [];
  if (!Array.isArray(words)) throw new Error('has to be a list of words: ["destination", "message"]');
  return words.map(String);
}

/** The JSON files a language has, from its own folder. */
export function jsonFilesOf(code: string): string[] {
  const folder = join(SITE_DIR, 'i18n', code);
  if (!existsSync(folder)) return [];
  return readdirSync(folder, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.json')).map((file) => file.replaceAll('\\', '/')).sort();
}

/** English words with what a language has written laid over them; a text it has and English has not stays too. */
function laidOver(english: Words, own: Words | undefined): Words {
  if (own === undefined) return english;
  if (typeof english === 'string' || typeof own === 'string') return own;
  if (Array.isArray(english) && Array.isArray(own)) return [...english.map((item: Words, i) => laidOver(item, own[i] as Words | undefined)), ...(own.slice(english.length) as Words[])];
  const [named, mine] = [english, own] as Record<string, Words>[];
  return { ...Object.fromEntries(Object.entries(named ?? {}).map(([name, item]) => [name, laidOver(item, mine?.[name])])), ...Object.fromEntries(Object.entries(mine ?? {}).filter(([name]) => named?.[name] === undefined)) };
}

/**
 * Lays out a language's JSON files with the English texts in them, and the theme's words in that language where
 * Docusaurus has them. What is written already stays, so it also adds the texts that are new since.
 *
 * @param code - the language
 * @returns the files, from the site's root
 */
export function layOut(code: string): string[] {
  writeTranslations(code);
  for (const name of wordNames()) {
    const file = join(SITE_DIR, wordsPath(name, code));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(laidOver(englishOf(name), ownWords(name, code)), null, 2)}\n`);
  }
  const list = join(SITE_DIR, 'i18n', code, SAME_LIST);
  if (!existsSync(list)) writeFileSync(list, '[]\n');
  return jsonFilesOf(code).map((file) => `i18n/${code}/${file}`);
}
