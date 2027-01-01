import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { withDirections } from './direction.ts';
import { newest } from './history.ts';
import { languageOf, SOURCE, type Language } from './languages.ts';

/**
 * The words that stand in data files instead of in a page's code, read in Node: for the site's configuration, its
 * plugins and the language check. Pages get the same words as `@words/<name>.json` (`src/plugins/words.ts`).
 *
 * English stands in `src/data/words/<name>.json`, every other language in `i18n/<code>/words/<name>.json` with the same
 * shape. Addresses, prices, limits, dates and ids are no words: they stay in the code, once, and no language repeats them.
 */

const SITE_DIR = fileURLToPath(new URL('../..', import.meta.url));

/** The files of `src/data/words`. A product's page has its words in `ecosystem/<id>` besides. */
export const WORD_FILES = ['site', 'home-guide', 'platforms'] as const;
export type WordFile = (typeof WORD_FILES)[number];

/** Text, or text under names and in lists, to any depth. */
export type Words = string | readonly Words[] | { readonly [name: string]: Words };

/** One product page's words: its card line, its head, its three questions, and the facts it shows, each under its id. */
export type ProductWords = {
  readonly line: string;
  readonly title: string;
  readonly description: string;
  readonly intro: string;
  readonly sections: readonly { readonly heading: string; readonly body: string }[];
  readonly facts: Readonly<Record<string, string>>;
};

const textOf = (file: string): string => readFileSync(join(SITE_DIR, file), 'utf8');
const json = <T>(file: string): T => JSON.parse(textOf(file)) as T;

/** Where a language keeps one file of words, from the site's root. */
export const wordsPath = (name: string, code: string): string => `i18n/${code}/words/${name}.json`;

/** The language this build is for. Docusaurus reads the configuration again for each one and names it here. */
export const buildLanguage = (): Language => languageOf(process.env.DOCUSAURUS_CURRENT_LOCALE ?? SOURCE);

/** A roster fact as a page prints it: closed with a full stop when it has no end of its own. */
const sentence = (text: string): string => (/[.!?]$/.test(text) ? text : `${text}.`);

/** The two files a product's English page is made of: its words as these docs wrote them, and the roster's facts. */
export const productFiles = (id: string): readonly string[] => [`src/data/ecosystem-pages/en/${id}.json`, `src/data/ecosystem-facts/${id}.json`];

/** The facts a product's page shows, in its order. */
function shownFacts([page = '', roster = '']: readonly string[]): { readonly id: string; readonly text: string; readonly checked: string }[] {
  const { facts: ids } = JSON.parse(page) as { facts: string[] };
  const { facts } = JSON.parse(roster) as { facts: ReturnType<typeof shownFacts> };
  return ids.flatMap((id) => facts.find((fact) => fact.id === id) ?? []);
}

/**
 * A product page's English words.
 *
 * @param texts - what stands in its two files
 */
export function productWords(texts: readonly string[]): ProductWords {
  const { line, title, description, intro, sections } = JSON.parse(texts[0] ?? '') as ProductWords;
  return { line, title, description, intro, sections, facts: Object.fromEntries(shownFacts(texts).map((fact) => [fact.id, sentence(fact.text)])) };
}

/** A product page's English words as they are now. */
export const englishProduct = (id: string): ProductWords => productWords(productFiles(id).map(textOf));

/** The newest day on which one of the facts on a product's page was checked: the day that page states, in every language. */
export const factsChecked = (id: string): string => newest(shownFacts(productFiles(id).map(textOf)).map(({ checked }) => checked)) ?? '';

/** English words with a language's own laid over them. Whatever that language has no text for yet stays English. */
function over(english: Words, own: Words | undefined, code: string): Words {
  if (typeof english === 'string') {
    if (typeof own !== 'string' || own.trim() === '') return english;
    return languageOf(code).dir === 'rtl' ? withDirections(own) : own;
  }
  if (Array.isArray(english)) return english.map((item: Words, i) => over(item, Array.isArray(own) ? (own[i] as Words | undefined) : undefined, code));
  const named = typeof own === 'object' && !Array.isArray(own) ? (own as Record<string, Words>) : {};
  return Object.fromEntries(Object.entries(english).map(([name, item]) => [name, over(item, named[name], code)]));
}

/** What a language has written under a name, or nothing when it has no such file yet. */
export function ownWords(name: string, code: string): Words | undefined {
  const file = wordsPath(name, code);
  return existsSync(join(SITE_DIR, file)) ? json<Words>(file) : undefined;
}

/** The English words under a name. */
export const englishWords = (name: WordFile): Words => json<Words>(`src/data/words/${name}.json`);

/**
 * One file of words in one language.
 *
 * @param name - the file, without its ending
 * @param code - the language
 * @returns the words in the English file's shape, complete: a line that language has not written yet is the English one
 */
export function wordsIn<T>(name: WordFile, code: string): T {
  const english = englishWords(name);
  return (code === SOURCE ? english : over(english, ownWords(name, code), code)) as T;
}

/** A product page's words in one language, with English where that language has none yet. */
export function productIn(id: string, code: string): ProductWords {
  const english = englishProduct(id);
  return code === SOURCE ? english : (over(english, ownWords(`ecosystem/${id}`, code), code) as ProductWords);
}
