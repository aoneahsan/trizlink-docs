/**
 * The language contract. Where a page or a word of a language is missing, Docusaurus shows the English one and says
 * nothing; this says it. `yarn build` runs it first, and stops while a language of `COMPLETE` has a fault.
 *
 *   yarn lang:check                         every language in one line, and the faults of the complete ones
 *   yarn lang:check fr                      everything about French
 *   yarn lang:check fr features/short-links the files with that in their path, every text of them
 *   yarn lang:check --start fr              lays out French's files of words, with the English texts in them
 *
 * - Every English page has its translation and no other page stands there; the same for every text in the JSON files.
 * - A page keeps the English page's ids, links, code, rows, steps, notes and tags (`src/lib/translation/page.ts`).
 * - A text keeps its slots, tags, addresses, numbers and names, has the plural forms of its language, holds no English
 *   left behind, and is written with the language's own signs (`text.ts` and `conventions.ts` there).
 * - The English pages have an id written behind every heading, or a link to it would lead nowhere in a translation.
 * - A translation whose English has changed since it was last written is named. That is a notice and no fault.
 *
 * A language that is not complete is reported and stops nothing. `TRANSLATING.md` is the guide for whoever writes one.
 */
import { fileURLToPath } from 'node:url';

import { COMPLETE, languageOf, LANGUAGES, SOURCE, type LanguageCode } from '../lib/languages.ts';
import { MORE_NAMES, NAMES } from '../lib/translation/conventions.ts';
import { englishTexts, isThere, jsonFilesOf, layOut, ownTexts, pagesOf, SAME_LIST, sameList, textOf, wordNames, type Page, type Texts } from '../lib/translation/files.ts';
import { pageReader, type ParsedPage } from '../lib/translation/markdown.ts';
import { englishFilesOf, olderThanEnglish, type Older } from '../lib/translation/older.ts';
import { pageFaults } from '../lib/translation/page.ts';
import { messageFaults, namesPattern, plain, proseOf, stillEnglish, type Judge } from '../lib/translation/text.ts';
import { wordsPath } from '../lib/words.ts';

type Translation = Exclude<LanguageCode, typeof SOURCE>;
type Reader = Awaited<ReturnType<typeof pageReader>>;

/** What is known about one language: what is wrong, and what nobody has written yet. */
interface Report {
  readonly code: Translation;
  readonly faults: readonly string[];
  readonly pagesToWrite: readonly string[];
  /** Files with the texts that are missing in them or still say what the English says. */
  readonly textsToWrite: ReadonlyMap<string, readonly string[]>;
  /** Files whose English has changed since: they may be right as they are, so nothing stops for them. */
  readonly older: readonly Older[];
  readonly pages: number;
  readonly texts: number;
}

const say = (line: string): void => void process.stdout.write(`${line}\n`);
const reasonOf = (error: unknown): string => (error instanceof Error ? error.message : String(error)).split('\n')[0] ?? '';

/** What every language stands on: each heading of the English pages has its id, and his title is the record's. */
function englishFaults(pages: readonly Page[]): string[] {
  const noId = pages.flatMap(({ english }) => {
    let isCode = false;
    return textOf(english).split('\n').flatMap((line, at) => {
      if (/^\s*(?:```|~~~)/.test(line)) isCode = !isCode;
      const lacksId = !isCode && /^#{2,6} /.test(line) && !/\{#[^}]+\}\s*$/.test(line);
      return lacksId ? [`${english}:${at + 1}: the heading has no id: yarn write-heading-ids . ${english} writes it`] : [];
    });
  });
  const [record, words] = ['src/data/owner-profile.json', 'src/data/words/site.json'];
  const { person } = JSON.parse(textOf(record)) as { person: { jobTitle: string } };
  const { jobTitle } = JSON.parse(textOf(words)) as { jobTitle: string };
  return person.jobTitle === jobTitle ? noId : [...noId, `${words}: jobTitle is “${jobTitle}”, in ${record} “${person.jobTitle}”`];
}

/** The products and the companies these docs write about, from the files that list them: a comparison page under its name. */
function namesHere(pages: readonly Page[]): { products: string[]; companies: ReadonlyMap<string, string> } {
  const { products } = JSON.parse(textOf('src/data/ecosystem.json')) as { products: { name: string }[] };
  const compared = pages.filter(({ name }) => name.startsWith('compare/') && name !== 'compare/index.md');
  const labelOf = (page: Page): string => /^sidebar_label: *(['"]?)(.+?)\1\s*$/m.exec(textOf(page.english))?.[2] ?? '';
  return { products: products.map(({ name }) => name), companies: new Map(compared.map((page) => [page.name, labelOf(page)])) };
}

/** The language's own list of same words: what is wrong with it, and a question that remembers which of them was needed. */
function sameWords(code: Translation): { same: Judge['same']; faults: string[]; unused: () => string[] } {
  const file = `i18n/${code}/${SAME_LIST}`;
  const faults: string[] = [];
  let list: readonly string[] = [];
  try {
    list = sameList(code);
  } catch (error) {
    faults.push(`${file}: ${reasonOf(error)}`);
  }
  const tooLong = list.filter((words) => words.trim().split(/\s+/).length > 3);
  const known = new Set(list.map(plain));
  const needed = new Set<string>();
  return {
    same: { has: (words) => known.has(words) && needed.add(words).size > 0 },
    faults: [...faults, ...tooLong.map((words) => `${file}: “${words}” has more than three words: translate it where it stands`)],
    unused: () => list.filter((words) => !needed.has(plain(words))).map((words) => `${file}: “${words}” is not needed: take it out`),
  };
}

/** One JSON file of a language beside its English texts. */
function compareTexts(judge: Judge, file: string, english: Texts, own: Texts): { faults: string[]; toWrite: string[] } {
  const isToWrite = ([id, source]: readonly [string, string]): boolean => {
    const mine = own.get(id) ?? '';
    return mine.trim() === '' || (plain(mine) === plain(source) && stillEnglish(judge, proseOf(source), proseOf(mine)).length > 0);
  };
  const toWrite = [...english].filter(isToWrite).map(([id]) => id);
  const written = [...english].filter(([id]) => !toWrite.includes(id));
  const faults = written.flatMap(([id, source]) => messageFaults(judge, id, source, own.get(id) ?? '').map((says) => `${file}: ${id}: ${says}`));
  const strangers = [...own.keys()].filter((id) => !english.has(id)).map((id) => `${file}: ${id}: is not in the English file: take it out`);
  return { faults: [...faults, ...strangers], toWrite };
}

/** Reads a page, or says where it can't be read: the build would stop at the same place. */
async function parse(read: Reader, file: string): Promise<ParsedPage | string> {
  try {
    return await read(file, textOf(file));
  } catch (error) {
    const { reason, line } = error as { reason?: string; line?: number };
    return `${file}:${line ?? 1}: can't be read: ${reason ?? reasonOf(error)}`;
  }
}

/**
 * Everything about one language, or about the files of it whose path holds `part`.
 *
 * @param texts - the English texts of every JSON file
 * @param read - reads a page
 */
async function reportOn(code: Translation, texts: ReadonlyMap<string, Texts>, read: Reader, part: string): Promise<Report> {
  const isMeant = (file: string): boolean => file.includes(part);
  const { pages, strangers } = await pagesOf(code);
  const { products, companies } = namesHere(pages);
  const list = sameWords(code);
  const nameList = [...NAMES, ...MORE_NAMES, ...products, ...companies.values()];
  const judge: Judge = { code, dir: languageOf(code).dir, nameList, names: namesPattern(nameList), keptNames: [...NAMES, ...products], same: list.same };

  const faults = list.faults.filter(isMeant);
  const textsToWrite = new Map<string, readonly string[]>();
  const files = [...texts].map(([name, english]) => ({ name, english, file: `i18n/${code}/${name}` })).filter(({ file }) => isMeant(file));
  for (const { name, english, file } of files) {
    try {
      const found = compareTexts(judge, file, english, ownTexts(code, name));
      faults.push(...found.faults);
      if (found.toWrite.length > 0) textsToWrite.set(file, found.toWrite);
    } catch (error) {
      faults.push(`${file}: ${reasonOf(error)}`);
    }
  }

  const meant = pages.filter(({ own }) => isMeant(own));
  for (const page of meant.filter(({ own }) => isThere(own))) {
    const [english, own] = [await parse(read, page.english), await parse(read, page.own)];
    if (typeof english === 'string' || typeof own === 'string') {
      faults.push(...[english, own].filter((fault) => typeof fault === 'string'));
      continue;
    }
    /* A comparison page keeps the name of its company, and the list of them keeps every one. */
    const compared = page.name === 'compare/index.md' ? [...companies.values()] : [companies.get(page.name)].filter((name) => name !== undefined);
    const found = pageFaults({ ...judge, keptNames: [...judge.keptNames, ...compared] }, english, own, textOf(page.own));
    faults.push(...found.map(({ line, says }) => `${page.own}:${line}: ${says}`));
  }

  const unknown = jsonFilesOf(code).filter((file) => !texts.has(file) && file !== SAME_LIST).map((file) => `i18n/${code}/${file}`);
  faults.push(...[...strangers, ...unknown].filter(isMeant).map((file) => `${file}: there is no English file for it`));
  const pagesToWrite = meant.filter(({ own }) => !isThere(own)).map(({ own }) => own);
  if (part === '' && pagesToWrite.length + textsToWrite.size === 0) faults.push(...list.unused());
  const pairs = [...pages.map(({ own, english }) => ({ own, english: [english] })), ...wordNames().map((name) => ({ own: wordsPath(name, code), english: englishFilesOf(name) }))];
  const older = olderThanEnglish(code, pairs.filter(({ own }) => isMeant(own)));
  return { code, faults: [...new Set(faults)], pagesToWrite, textsToWrite, older, pages: meant.length, texts: files.reduce((sum, { english }) => sum + english.size, 0) };
}

/** What is still to write, in full, or in short: how many pages in each folder, and a file's first texts. */
function toWriteLines({ code, pagesToWrite, textsToWrite }: Report, inFull: boolean): string[] {
  const folders = new Map<string, number>();
  for (const page of pagesToWrite) {
    const folder = page.replace(/^.*?\/(?:current|docusaurus-plugin-content-blog)\//, '').split('/').slice(0, -1).join('/') || 'intro';
    folders.set(folder, (folders.get(folder) ?? 0) + 1);
  }
  const pages = inFull || pagesToWrite.length <= 12
    ? pagesToWrite.map((file) => `${file}: to write`)
    : [`${code}: ${pagesToWrite.length} pages to write: ${[...folders].map(([folder, n]) => `${folder} ${n}`).join(', ')}`];
  return [...pages, ...[...textsToWrite].flatMap(([file, ids]) => (inFull || ids.length <= 3
    ? ids.map((id) => `${file}: ${id}: to write`)
    : [`${file}: ${ids.length} texts to write: ${ids.slice(0, 3).join(', ')} …`]))];
}

/** The notice about files whose English has changed since, each with the command that shows what has. */
function olderLines({ code, older }: Report, inFull: boolean): string[] {
  if (older.length === 0) return [];
  const named = inFull || older.length <= 3
    ? older.map(({ own, english, commit, day }) => `  ${own}, written ${day}: git diff ${commit.slice(0, 9)} -- ${english.join(' ')}`)
    : [`  ${older.length} files: yarn lang:check ${code} names them`];
  return [`${code}: the English has changed since these were written (a notice, nothing stops for it):`, ...named];
}

function summaryOf(report: Report, isPart: boolean): string {
  const { code, faults, pagesToWrite, textsToWrite, pages, texts } = report;
  const textsLeft = [...textsToWrite.values()].reduce((sum, ids) => sum + ids.length, 0);
  const isReady = faults.length + pagesToWrite.length + textsLeft === 0;
  const counts = `${code}: ${pages - pagesToWrite.length} of ${pages} pages, ${texts - textsLeft} of ${texts} texts, ${faults.length} to correct`;
  if (COMPLETE.includes(code)) return `${counts}. ${isReady ? 'Online.' : 'It is in COMPLETE, so the build stops here.'}`;
  return `${counts}. ${isReady && !isPart ? 'Ready: its code can go into COMPLETE.' : 'Not online yet, so this stops nothing.'}`;
}

/** The command. Gives back whether something that has to be right is wrong. */
async function run(args: readonly string[]): Promise<boolean> {
  const [code, part = ''] = args.filter((arg) => !arg.startsWith('--'));
  const [option, ...more] = args.filter((arg) => arg.startsWith('--'));
  if (code !== undefined) languageOf(code);
  if (option !== undefined) {
    if (option !== '--start' || more.length > 0 || code === undefined || code === SOURCE) throw new Error('lang:check knows one option, with a language: yarn lang:check --start fr');
    say(`${layOut(code).join('\n')}\nEvery page is a file of its own, written beside the English one: see TRANSLATING.md. Then: yarn lang:check ${code}`);
    return false;
  }

  const english = englishFaults((await pagesOf(SOURCE)).pages);
  english.forEach(say);
  const translations = LANGUAGES.map((language) => language.code).filter((other) => other !== SOURCE);
  const wanted = translations.filter((other) => (code === undefined ? isThere(`i18n/${other}`) || COMPLETE.includes(other) : other === code));
  if (wanted.length === 0) say(`lang:check: ${english.length === 0 ? 'the English pages are ready to be translated' : `${english.length} to correct in the English pages`}`);
  if (wanted.length === 0) return english.length > 0;

  const [texts, read] = [englishTexts(), await pageReader()];
  let isWrong = english.length > 0;
  for (const language of wanted) {
    const report = await reportOn(language, texts, read, part);
    const isOnline = COMPLETE.includes(language);
    const open = [...report.faults, ...toWriteLines(report, isOnline || part !== '')];
    if (isOnline || code !== undefined) open.forEach(say);
    if (code !== undefined && open.some((line) => /still in English|to write/.test(line))) say(`A word that is the same in this language and in English goes into i18n/${language}/${SAME_LIST}.`);
    olderLines(report, code !== undefined).forEach(say);
    say(summaryOf(report, part !== ''));
    isWrong ||= isOnline && open.length > 0;
  }
  return isWrong;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = (await run(process.argv.slice(2))) ? 1 : 0;
  } catch (error) {
    process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    process.exitCode = 1;
  }
}
