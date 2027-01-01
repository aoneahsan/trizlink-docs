import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

/**
 * What git knows about the files of this repository: when a page's words last changed, in every language. It is asked
 * once for all of them, because a thousand questions, one per file, take a minute.
 */

const SITE_DIR = fileURLToPath(new URL('../..', import.meta.url));

/** The last commit that changed a file, and its day. */
export interface Change {
  readonly commit: string;
  readonly day: string;
}

/**
 * Asks git something.
 *
 * @param args - the command and its options
 * @param input - what the command reads, if it reads something
 * @returns the answer; an empty one where there is no git, no history or no such file, so that nothing stops for that
 */
export function git(args: readonly string[], input = ''): Buffer {
  try {
    return execFileSync('git', ['-c', 'core.quotepath=off', '-c', 'log.showSignature=false', ...args], { cwd: SITE_DIR, input, maxBuffer: 2 ** 28, stdio: ['pipe', 'pipe', 'ignore'] });
  } catch {
    return Buffer.alloc(0);
  }
}

const dayOf = (seconds: string): string => new Date(Number(seconds) * 1000).toISOString().slice(0, 10);

/**
 * The last change of every file in some folders. `-c` names a file under a merge that changed it, which a plain log
 * leaves out.
 *
 * @param folders - folders or files, from the site's root
 * @returns the changes by file; a file nobody has committed yet is not among them
 */
export function lastChanges(...folders: readonly string[]): ReadonlyMap<string, Change> {
  const changes = new Map<string, Change>();
  let change: Change | undefined;
  for (const line of git(['log', '-c', '--no-renames', '--format=@%H %ct', '--name-only', '--', ...folders]).toString().split('\n')) {
    const [, commit, seconds = ''] = /^@([0-9a-f]+) (\d+)$/.exec(line) ?? [];
    if (commit !== undefined) change = { commit, day: dayOf(seconds) };
    else if (line !== '' && change !== undefined && !changes.has(line)) changes.set(line, change);
  }
  return changes;
}

/**
 * A file line by line, each with the day it last changed.
 *
 * @param file - from the site's root
 * @returns nothing for a file git does not know, and no day for a line nobody has committed yet
 */
export function linesWithDays(file: string): { readonly text: string; readonly day: string | undefined }[] {
  const lines: { text: string; day: string | undefined }[] = [];
  let [commit, day] = ['', ''];
  for (const line of git(['blame', '--line-porcelain', '--', file]).toString().split('\n')) {
    if (/^[0-9a-f]{40} /.test(line)) commit = line.slice(0, 40);
    else if (line.startsWith('committer-time ')) day = dayOf(line.slice('committer-time '.length));
    else if (line.startsWith('\t')) lines.push({ text: line.slice(1), day: /^0+$/.test(commit) ? undefined : day });
  }
  return lines;
}

/**
 * The files of a folder that are not as they were committed: somebody is at them.
 *
 * @param folder - from the site's root
 */
export const changedNow = (folder: string): ReadonlySet<string> =>
  new Set(git(['diff', '--name-only', '--no-renames', 'HEAD', '--', folder]).toString().split('\n').filter((file) => file !== ''));

/**
 * Files as they were.
 *
 * @param names - each as git names it, `<commit>:<file>`
 * @returns the texts under those names; one that was not there is not among them
 */
export function textsAt(names: readonly string[]): ReadonlyMap<string, string> {
  const texts = new Map<string, string>();
  const answer = names.length === 0 ? Buffer.alloc(0) : git(['cat-file', '--batch=%(objectsize)'], names.map((name) => `${name}\n`).join(''));
  let at = 0;
  for (const name of names) {
    const end = answer.indexOf('\n', at);
    if (end === -1) break;
    const size = answer.toString('utf8', at, end);
    at = end + 1;
    /* A file that was not there is answered with one line, `<name> missing`. */
    if (!/^\d+$/.test(size)) continue;
    texts.set(name, answer.toString('utf8', at, at + Number(size)).replaceAll('\r\n', '\n'));
    at += Number(size) + 1;
  }
  return texts;
}

/** The latest of some days, leaving out the ones nobody knows. */
export const newest = (days: readonly (string | null | undefined)[]): string | undefined => days.filter((day) => typeof day === 'string').sort().at(-1);
