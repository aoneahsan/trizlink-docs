import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { attributes, htmlFiles, isRedirectPage, jsonLd } from './built-html.ts';
import { ONLINE, prefixOf, SOURCE, type Language } from './languages.ts';

/**
 * What the finished pages of the online languages owe each other. Docusaurus builds every language for itself, so only
 * the whole build shows whether they fit together (`seo-contract.mts` runs this on it):
 *
 * - Every English page is there in each of them, and no other page is. It says its language, its direction and its own
 *   address (`<html lang dir>`, canonical, `og:locale`).
 * - It names the same page in every online language, and the English one for everybody else (`hreflang`, `x-default`).
 *   Search engines drop the whole group when one page of it names another address.
 * - Its headings have the English page's ids, so a link with a `#` and the language button keep a reader's place, and it
 *   gives search engines the same kinds of data.
 * - `sitemap.xml` at the root has every page in every language with the same alternates, and no language has its own.
 */

/** What is read off one page. */
interface PageFacts {
  readonly language: string;
  readonly canonical: string;
  readonly ogLocales: readonly string[];
  /** `ar https://docs.trizlink.com/ar/`, one for each `hreflang`. */
  readonly alternates: readonly string[];
  readonly headings: readonly string[];
  readonly data: readonly string[];
}

/** A page that stays out of search engines, and so out of the sitemap. */
const NO_INDEX = /<meta\b[^>]*name="?robots"?[^>]*noindex/i;

const NOT_SHOWN = /<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi;

function factsOf(html: string): PageFacts {
  const tags = [...html.slice(0, html.search(/<\/head>/i)).matchAll(/<(?:link|meta)\b[^>]*>/gi)].map(([tag]) => attributes(tag));
  const valuesOf = (name: string, value: string, wanted: string): string[] => tags.filter((tag) => tag.get(name) === value).map((tag) => tag.get(wanted) ?? '');
  const page = attributes(/<html\b[^>]*>/i.exec(html)?.[0] ?? '');
  return {
    language: `lang="${page.get('lang') ?? ''}" dir="${page.get('dir') ?? ''}"`,
    canonical: valuesOf('rel', 'canonical', 'href')[0] ?? '',
    ogLocales: [...valuesOf('property', 'og:locale', 'content'), ...valuesOf('property', 'og:locale:alternate', 'content').sort()],
    alternates: tags.filter((tag) => tag.has('hreflang')).map((tag) => `${tag.get('hreflang')} ${tag.get('href')}`).sort(),
    headings: [...html.replace(NOT_SHOWN, '').matchAll(/<h[1-6]\b[^>]*>/gi)].map(([tag]) => attributes(tag).get('id') ?? ''),
    data: jsonLd(html).map((block) => String(block['@type'])).sort(),
  };
}

/** What one list has and the other has not, said in a few words. */
function difference(own: readonly string[], english: readonly string[]): string {
  const at = english.findIndex((item, i) => item !== own[i]);
  return at === -1 ? `“${own[english.length] ?? ''}” is not on the English page` : `“${own[at] ?? 'nothing'}” stands where the English page has “${english[at]}”`;
}

const isSame = (a: readonly string[], b: readonly string[]): boolean => a.length === b.length && a.every((item, i) => item === b[i]);

/** One page of a language against what it has to say about itself, and against the English page. */
function pageProblems(facts: PageFacts, english: PageFacts, language: Language, addressIn: (code: string) => string): string[] {
  const { code, dir, og } = language;
  const problems: string[] = [];
  if (facts.language !== `lang="${code}" dir="${dir}"`) problems.push(`is marked ${facts.language}, not lang="${code}" dir="${dir}"`);
  if (facts.canonical !== addressIn(code)) problems.push(`its canonical is ${facts.canonical || 'missing'}`);
  const others = ONLINE.filter((other) => other.code !== code).map((other) => other.og as string).sort();
  if (!isSame(facts.ogLocales, [og, ...others])) problems.push(`og:locale is ${facts.ogLocales.join(', ') || 'missing'}, not ${[og, ...others].join(', ')}`);
  for (const wanted of alternatesOf(addressIn)) if (!facts.alternates.includes(wanted)) problems.push(`hreflang ${wanted.split(' ')[0]} is missing or leads to another page`);
  if (facts.alternates.length !== ONLINE.length + 1) problems.push(`${facts.alternates.length} hreflang links, not ${ONLINE.length + 1}`);
  if (!isSame(facts.headings, english.headings)) problems.push(`heading ids: ${difference(facts.headings, english.headings)}`);
  if (!isSame(facts.data, english.data)) problems.push(`data for search engines: ${difference(facts.data, english.data)}`);
  return problems;
}

const alternatesOf = (addressIn: (code: string) => string): string[] => [...ONLINE.map(({ code }) => `${code} ${addressIn(code)}`), `x-default ${addressIn(SOURCE)}`];

/** What `sitemap.xml` lists: each address with the alternates it names. */
function sitemapEntries(buildDir: string): ReadonlyMap<string, readonly string[]> {
  const xml = readFileSync(join(buildDir, 'sitemap.xml'), 'utf8');
  return new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry = '']) =>
    [/<loc>([^<]+)/.exec(entry)?.[1] ?? '', [...entry.matchAll(/<xhtml:link\b[^>]*>/g)].map(([tag]) => attributes(tag)).map((tag) => `${tag.get('hreflang')} ${tag.get('href')}`)] as const));
}

/** One address in `sitemap.xml`: it is listed, and with more than one language online it names all its alternates. */
function entryProblems(links: readonly string[] | undefined, address: string, addressIn: (code: string) => string): string[] {
  if (links === undefined) return [`sitemap.xml: ${address} is missing`];
  return isSame(links, ONLINE.length === 1 ? [] : alternatesOf(addressIn)) ? [] : [`sitemap.xml: ${address} does not name the page's other languages`];
}

/**
 * Checks the whole build.
 *
 * @param buildDir - the output folder; every language but English has its own folder in it
 * @param siteUrl - the site's origin
 * @returns the problems found, each with its page in front
 */
export function languageProblems(buildDir: string, siteUrl: string): string[] {
  const folderOf = (code: string): string => join(buildDir, code === SOURCE ? '' : code);
  const translated = ONLINE.filter(({ code }) => code !== SOURCE);
  const read = (code: string, file: string): string => readFileSync(join(folderOf(code), file), 'utf8');
  const pages = htmlFiles(buildDir).filter((file) => file.endsWith('index.html') && !translated.some(({ code }) => file.startsWith(`${code}/`)));
  const entries = sitemapEntries(buildDir);
  const problems: string[] = [];

  for (const { code } of translated) {
    const built = existsSync(folderOf(code)) ? htmlFiles(folderOf(code)).filter((file) => file.endsWith('index.html')) : [];
    problems.push(...pages.filter((file) => !built.includes(file)).map((file) => `/${code} ${file}: was not built`));
    problems.push(...built.filter((file) => !pages.includes(file)).map((file) => `/${code} ${file}: there is no English page for it`));
    if (existsSync(join(folderOf(code), 'sitemap.xml'))) problems.push(`/${code} sitemap.xml: the one at the root has every language`);
  }
  for (const file of pages) {
    const html = read(SOURCE, file);
    if (isRedirectPage(html) || NO_INDEX.test(html)) continue;
    const english = factsOf(html);
    const addressIn = (code: string): string => `${siteUrl}${prefixOf(code)}/${file.replace(/index\.html$/, '')}`;
    for (const language of ONLINE) {
      if (!existsSync(join(folderOf(language.code), file))) continue;
      problems.push(...entryProblems(entries.get(addressIn(language.code)), addressIn(language.code), addressIn));
      const facts = language.code === SOURCE ? english : factsOf(read(language.code, file));
      problems.push(...pageProblems(facts, english, language, addressIn).map((problem) => `${prefixOf(language.code) || '/'} ${file}: ${problem}`));
    }
  }
  return problems;
}
