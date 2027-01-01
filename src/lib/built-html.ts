import { readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/** Reading a finished build: what the checks on it have in common (`seo-contract.mts`, `built-languages.ts`). */

/**
 * Every page in a folder of the build.
 *
 * @param dir - the folder
 * @param base - what the paths start from
 * @returns paths such as `features/widgets/index.html`
 */
export function htmlFiles(dir: string, base = dir): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, base);
    return entry.name.endsWith('.html') ? [relative(base, full).split(sep).join('/')] : [];
  });
}

/** One tag's attributes, quoted or not: minified output writes `rel=noopener` without quotes. */
export function attributes(tag: string): Map<string, string> {
  const found = new Map<string, string>();
  for (const [, name = '', double, single, bare] of tag.matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    found.set(name.toLowerCase(), (double ?? single ?? bare ?? '').replace(/&amp;/g, '&'));
  }
  return found;
}

/** The JSON-LD blocks of one built page, parsed; a block that does not parse is left out here and named by `pageProblems`. */
export function jsonLd(html: string): Record<string, unknown>[] {
  return [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
    try {
      return [JSON.parse(json ?? '') as Record<string, unknown>];
    } catch {
      return [];
    }
  });
}

/** A page that only sends its reader on to another address. */
export const isRedirectPage = (html: string): boolean => /http-equiv=["']?refresh/i.test(html);
