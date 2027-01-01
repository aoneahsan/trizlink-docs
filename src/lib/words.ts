import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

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

const json = <T>(file: string): T => JSON.parse(readFileSync(file, 'utf8')) as T;

/** Where a language keeps one file of words, from the site's root. */
export const wordsPath = (name: string, code: string): string => `i18n/${code}/words/${name}.json`;

/** The language this build is for. Docusaurus reads the configuration again for each one and names it here. */
export const buildLanguage = (): Language => languageOf(process.env.DOCUSAURUS_CURRENT_LOCALE ?? SOURCE);

/** A roster fact as a page prints it: closed with a full stop when it has no end of its own. */
const sentence = (text: string): string => (/[.!?]$/.test(text) ? text : `${text}.`);

/** A product page's English words, from the page as these docs wrote it and the roster's facts it shows. */
export function englishProduct(id: string): ProductWords {
  const page = json<Omit<ProductWords, 'facts'> & { facts: string[] }>(join(SITE_DIR, 'src/data/ecosystem-pages/en', `${id}.json`));
  const { facts } = json<{ facts: { id: string; text: string }[] }>(join(SITE_DIR, 'src/data/ecosystem-facts', `${id}.json`));
  const shown = page.facts.map((factId) => [factId, sentence(facts.find((fact) => fact.id === factId)?.text ?? '')] as const);
  return { line: page.line, title: page.title, description: page.description, intro: page.intro, sections: page.sections, facts: Object.fromEntries(shown) };
}

/** English words with a language's own laid over them. Whatever that language has no text for yet stays English. */
function over(english: Words, own: Words | undefined): Words {
  if (typeof english === 'string') return typeof own === 'string' && own.trim() !== '' ? own : english;
  if (Array.isArray(english)) return english.map((item: Words, i) => over(item, Array.isArray(own) ? (own[i] as Words | undefined) : undefined));
  const named = typeof own === 'object' && !Array.isArray(own) ? (own as Record<string, Words>) : {};
  return Object.fromEntries(Object.entries(english).map(([name, item]) => [name, over(item, named[name])]));
}

/** What a language has written under a name, or nothing when it has no such file yet. */
export function ownWords(name: string, code: string): Words | undefined {
  const file = join(SITE_DIR, wordsPath(name, code));
  return existsSync(file) ? json<Words>(file) : undefined;
}

/** The English words under a name. */
export const englishWords = (name: WordFile): Words => json<Words>(join(SITE_DIR, 'src/data/words', `${name}.json`));

/**
 * One file of words in one language.
 *
 * @param name - the file, without its ending
 * @param code - the language
 * @returns the words in the English file's shape, complete: a line that language has not written yet is the English one
 */
export function wordsIn<T>(name: WordFile, code: string): T {
  const english = englishWords(name);
  return (code === SOURCE ? english : over(english, ownWords(name, code))) as T;
}

/** A product page's words in one language, with English where that language has none yet. */
export function productIn(id: string, code: string): ProductWords {
  const english = englishProduct(id);
  return code === SOURCE ? english : (over(english, ownWords(`ecosystem/${id}`, code)) as ProductWords);
}
