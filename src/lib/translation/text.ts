import type { LanguageCode } from '../languages.ts';
import { CONVENTIONS, EVERYWHERE, MARK, SCRIPT, SHORTEST } from './conventions.ts';

/**
 * One text beside the English it comes from: what is lost, what is still English, and what the language writes another
 * way. A text is a message of a JSON file, or a heading, a paragraph or a table's cell of a page (`page.ts`).
 */

/** What the check knows of the language it reads. */
export interface Judge {
  readonly code: Exclude<LanguageCode, 'en'>;
  readonly dir: 'ltr' | 'rtl';
  /** The names and everyday signs that stay in Latin letters: not one of them is English left over. */
  readonly nameList: readonly string[];
  /** The same as one pattern (`namesPattern`). */
  readonly names: RegExp;
  /** The names a page has to keep when the English one has them. */
  readonly keptNames: readonly string[];
  /** Words that are the same in both languages, in small letters: the language's own list. */
  readonly same: { has(words: string): boolean };
}

/** One pattern for many names, the longest first, so "Google Play" is not read as "Google". */
export function namesPattern(names: readonly string[], flags = 'g'): RegExp {
  const longestFirst = [...new Set(names)].sort((a, b) => b.length - a.length).map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`(?<![A-Za-z0-9])(?:${longestFirst.join('|')})(?![A-Za-z0-9])`, flags);
}

/** Web and mail addresses, and paths: nobody translates them. */
const ADDRESS = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+|(?:https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}(?:\/(?:[\w./?=&#%{}-]*[\w/=&#%{}-])?)?|(?<![\w<.])\/[\w-]+(?:[/.][\w-]+)*\/?/g;
const SLOT = /\{\w+\}/g;
const TAG = /<\/?[a-z]+ ?\/?>/gi;

/** A text with one mark in the place of every address and slot, and without its tags. */
export const proseOf = (text: string): string => text.replace(TAG, '').replace(ADDRESS, MARK).replace(SLOT, MARK);

/** The addresses of a text, which a translation keeps letter for letter. */
export const addressesIn = (text: string): string[] => text.match(ADDRESS) ?? [];

/** A text as a report quotes it: one line, its beginning only. */
export function short(text: string): string {
  const line = text.replaceAll(MARK, '…').replace(/\s+/g, ' ').trim();
  return `“${line.length > 64 ? `${line.slice(0, 60).trimEnd()} …` : line}”`;
}

/** A text as the list of same words has it: small letters, no sign at its end. */
export const plain = (text: string): string => text.replace(/\s+/g, ' ').trim().replace(/[.:,;]+$/, '').toLowerCase();

const WORD = /[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu;
const wordsIn = (text: string): string[] => (text.match(WORD) ?? []).map((word) => word.toLowerCase());

/** Words that stand side by side in both texts, as many as `least` or more: nobody writes the same four by chance. */
function sharedRuns(english: string, own: string, least: number): string[] {
  const line = ` ${wordsIn(english).join(' ')} `;
  const runs: string[] = [];
  let run: string[] = [];
  let end = 0;
  const close = (): void => {
    if (run.length >= least) runs.push(run.join(' '));
    run = [];
  };
  for (const found of own.matchAll(WORD)) {
    const word = found[0].toLowerCase();
    if (!/^[\s,]{1,2}$/.test(own.slice(end, found.index)) || !line.includes(` ${[...run, word].join(' ')} `)) close();
    if (line.includes(` ${[...run, word].join(' ')} `)) run.push(word);
    end = found.index + found[0].length;
  }
  close();
  return runs;
}

/** Codes inside a text: letters in capitals (API, URLs), and letters with a digit or a low line (v2, GS1, utm_source). */
const CODE = /(?<![A-Za-z0-9])(?:[A-Z][A-Z0-9/]+s?|\w*[\d_]\w*)(?![A-Za-z0-9])/g;

/**
 * What of a text is still English. Names, codes and the language's own list of same words are left out.
 *
 * @param english - the English text, its codes, slots and addresses already marks
 * @param own - the translation, the same way
 * @returns the words, each once; the whole text when nothing of it was translated
 */
export function stillEnglish(judge: Judge, english: string, own: string): string[] {
  const bare = own.replace(judge.names, MARK).replace(CODE, MARK);
  if (!/[A-Za-z]{2,}/.test(bare)) return [];
  const isSame = (run: string): boolean => judge.same.has(run) || run.split(' ').every((word) => judge.same.has(word));
  if (plain(own) === plain(english)) return isSame(plain(own)) ? [] : [own];
  const bareEnglish = english.replace(judge.names, MARK).replace(CODE, MARK);
  if (SCRIPT[judge.code] === undefined) return sharedRuns(bareEnglish, bare, 4).filter((run) => !isSame(run));
  /* In another script every word in Latin letters is a name or a code, or was left behind. */
  const known = new Set(wordsIn(bareEnglish));
  const left = [...bare.matchAll(/[A-Za-z]{2,}(?:[’-][A-Za-z]+)*/g)].map(([word]) => word).filter((word) => known.has(word.toLowerCase()) && !isSame(word.toLowerCase()));
  const runs = sharedRuns(bareEnglish, bare, 2).filter((run) => !isSame(run));
  return [...new Set([...runs, ...left.filter((word) => !runs.some((run) => run.split(' ').includes(word.toLowerCase())))])];
}

/**
 * Words in bold or in italics that are still the English ones: a button's name, most of the time. Only where the
 * language has Latin letters; in another script `stillEnglish` finds them in the text itself.
 */
export function labelFaults(judge: Judge, english: readonly string[], own: readonly string[]): string[] {
  if (SCRIPT[judge.code] !== undefined) return [];
  const source = new Set(english.map(plain));
  return [...new Set(own)].filter((label) => source.has(plain(label)) && stillEnglish(judge, label, label).length > 0).map((label) => `still in English: ${short(label)}`);
}

/** The numbers of a text, without what groups their digits: 50,000 and 50 000 are one number, 9.99 and 9,99 too. */
export function numbersIn(text: string): string[] {
  const joined = text.replace(/(?<=\d)[ \u00A0\u202F\u2009’](?=\d{3}(?!\d))|(?<=\d)[.,](?=\d)/g, '');
  return joined.match(/(?<![A-Za-z\d])\d+/g) ?? [];
}

const countOf = (text: string, sign: string): number => text.split(sign).length - 1;

function arrowFault(judge: Judge, english: string, own: string): string[] {
  const [on, back] = judge.dir === 'rtl' ? ['←', '→'] : ['→', '←'];
  if (countOf(own, on) === countOf(english, '→') && countOf(own, back) === countOf(english, '←')) return [];
  return [judge.dir === 'rtl' ? 'an arrow points the way the language is read: an English → is ← here' : 'an arrow of the English text is missing or turned'];
}

/**
 * Everything that can be said about one text. Codes, slots and addresses are marks already.
 *
 * @returns what is wrong, in words; empty when nothing is
 */
export function proseFaults(judge: Judge, english: string, own: string): string[] {
  const left = stillEnglish(judge, english, own);
  if (left.length === 1 && left[0] === own) return [`still in English: ${short(own)}`];
  const faults = left.map((words) => `still in English: ${short(words)}`);
  /* One and two may be words in a sentence, and in Arabic they are part of one. */
  const numbers = new Set([...numbersIn(own), '1', '2']);
  for (const number of new Set(numbersIn(english))) if (!numbers.has(number)) faults.push(`the number ${number} is missing`);
  if (english.length > 150 && own.length < english.length * SHORTEST[judge.code]) {
    faults.push(`${own.length} letters where the English has ${english.length}: is a sentence missing?`);
  }
  return [...faults, ...arrowFault(judge, english, own), ...conventionFaults(judge, own)];
}

/** The questions of a page are listed for search engines, and the build knows a question by the mark it ends with. */
export const questionFaults = (english: string, own: string): string[] =>
  (english.trimEnd().endsWith('?') && !/[?？؟]$/.test(own.trimEnd()) ? ['a question ends with its question mark'] : []);

/** What a text does that its language does not, with the place where it does it. */
export function conventionFaults(judge: Judge, own: string): string[] {
  const script = SCRIPT[judge.code];
  /* A Chinese date is written without spaces. */
  const text = judge.code === 'zh-Hans' ? own.replace(/\d+年(?:\d+月)?(?:\d+日)?|\d+月(?:\d+日)?/g, '日') : own;
  const rules = script === undefined || script.test(text) ? [...EVERYWHERE, ...CONVENTIONS[judge.code]] : EVERYWHERE;
  return rules.flatMap(([pattern, says]) => {
    const found = pattern.exec(text);
    return found === null ? [] : [`${says} (at ${short(text.slice(Math.max(0, found.index - 8), found.index + found[0].length + 8).slice(0, 48))})`];
  });
}

/**
 * The plural forms a language needs for whole numbers, in the order Docusaurus reads them, each with whether it is said
 * of one number alone: Spanish `one` is 1, French `one` is 0 and 1, Russian `one` is 1, 21, 31 and so on.
 */
export function pluralForms(code: string): { readonly name: string; readonly alone: boolean }[] {
  const rules = new Intl.PluralRules(code);
  const numbers = Array.from({ length: 200 }, (_, n) => rules.select(n));
  return (['zero', 'one', 'two', 'few', 'many', 'other'] as const)
    .map((name) => ({ name, times: numbers.filter((form) => form === name).length }))
    .filter(({ times }) => times > 0)
    .map(({ name, times }) => ({ name, alone: times === 1 }));
}

/** Texts one of which a number picks: Docusaurus keeps them in one message, with | between them. */
export const isPlural = (id: string, english: string): boolean => id.endsWith('.plurals') || english.includes('|');

const listOf = (text: string, pattern: RegExp): string[] => (text.match(pattern) ?? []).map((tag) => tag.replace(/\s+/g, '').toLowerCase()).sort();

/** Things of a list that the other list has fewer of. */
export function lacking<T>(from: readonly T[], inThis: readonly T[]): T[] {
  const left = [...inThis];
  return from.filter((item) => {
    const at = left.indexOf(item);
    if (at === -1) return true;
    left.splice(at, 1);
    return false;
  });
}

function slotFaults(english: string, own: string, mayLack: boolean): string[] {
  const wanted: string[] = english.match(SLOT) ?? [];
  const got: string[] = own.match(SLOT) ?? [];
  return [
    ...(mayLack ? [] : lacking(wanted, got).map((slot) => `${slot} is missing`)),
    ...[...new Set(got)].filter((slot) => !wanted.includes(slot)).map((slot) => `${slot} is not in the English text`),
  ];
}

/**
 * One message of `code.json`, of the theme's files or of our own files of words.
 *
 * @param id - its name in the file
 * @returns what is wrong with it, empty when nothing is
 */
export function messageFaults(judge: Judge, id: string, english: string, own: string): string[] {
  const faults = [
    ...lacking(listOf(english, TAG), listOf(own, TAG)).map((tag) => `${tag} is missing`),
    ...lacking(listOf(own, TAG), listOf(english, TAG)).map((tag) => `${tag} is not in the English text`),
    ...lacking(addressesIn(english), addressesIn(own)).map((address) => `${address} is missing or changed`),
    ...(id.endsWith('.heading') ? questionFaults(english, own) : []),
  ];
  if (/<([a-z]+)>\s*<\/\1>/i.test(own)) faults.push('two tags with no words between them');
  if (!isPlural(id, english)) return [...faults, ...slotFaults(english, own, false), ...proseFaults(judge, proseOf(english), proseOf(own))];
  const wanted = pluralForms(judge.code);
  const forms = own.split('|');
  /* Russian has a fourth form, for fractions. Nothing here is counted in those, so it may stand there or not. */
  const spare = wanted.at(-1)?.name === 'other' ? 0 : 1;
  if (forms.length < wanted.length || forms.length > wanted.length + spare) {
    return [...faults, `${forms.length} plural form${forms.length === 1 ? '' : 's'}, and the language needs ${wanted.length}: ${wanted.map(({ name }) => name).join(' | ')}`];
  }
  const source = english.split('|').at(-1) ?? english;
  return [...faults, ...forms.flatMap((form, at) => {
    /* Said of one number alone, a form may say it in words: "a minute", رابطان. */
    const { name, alone } = wanted[at] ?? { name: 'other', alone: false };
    return [...slotFaults(source, form, alone), ...proseFaults(judge, proseOf(source), proseOf(form))].map((fault) => `plural form “${name}”: ${fault}`);
  })];
}
