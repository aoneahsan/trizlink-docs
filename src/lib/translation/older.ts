import { changedNow, lastChanges, textsAt, type Change } from '../history.ts';
import { productFiles, productWords } from '../words.ts';
import { textOf } from './files.ts';

/**
 * An English page that only says something else than before has the same headings, links and numbers, so nothing in the
 * files shows that its translations are behind. Git does: it has the English file as it was when each of them was last
 * written.
 */

/** A file of a language beside the English ones it is written from: one, or a product's two. */
export interface Pair {
  readonly own: string;
  readonly english: readonly string[];
}

/** One whose English has changed since, with the commit it was last written in. */
export type Older = Pair & Change;

/* What a page says, without what no reader sees: the ids behind its headings, its day, and where its lines are broken. */
const said = (page: string): string => page.replace(/^last_update:\n(?:[ \t]+.*\n)+/m, '').replace(/\\?\{#[^{}\s]+\}$/gm, '').replace(/\s+/g, ' ').trim();

/** The words in some English files. Nothing for a file that was not there, or that nobody can read any more. */
function wordsOf([file, ...more]: readonly (string | undefined)[]): string | undefined {
  if (file === undefined || more.includes(undefined)) return undefined;
  try {
    return more.length === 0 ? said(file) : JSON.stringify(productWords([file, ...(more as string[])]));
  } catch {
    return undefined;
  }
}

/**
 * The translations whose English has changed since they were last written.
 *
 * What git can't tell is left out instead of guessed: a file nobody has committed yet, one that is being written on, a
 * text in `code.json` (its English stands in the code), and everything that is older than the history of a shallow clone.
 *
 * @param code - the language
 * @param pairs - its files
 */
export function olderThanEnglish(code: string, pairs: readonly Pair[]): Older[] {
  const folder = `i18n/${code}`;
  const [changes, open] = [lastChanges(folder), changedNow(folder)];
  const written = pairs.flatMap((pair): Older[] => {
    const change = open.has(pair.own) ? undefined : changes.get(pair.own);
    return change === undefined ? [] : [{ ...pair, ...change }];
  });
  const then = textsAt(written.flatMap(({ commit, english }) => english.map((file) => `${commit}:${file}`)));
  return written.filter(({ commit, english }) => {
    const was = wordsOf(english.map((file) => then.get(`${commit}:${file}`)));
    return was !== undefined && was !== wordsOf(english.map(textOf));
  });
}

/** The English files behind one of our own files of words. */
export const englishFilesOf = (name: string): readonly string[] =>
  name.startsWith('ecosystem/') ? productFiles(name.slice('ecosystem/'.length)) : [`src/data/words/${name}.json`];
