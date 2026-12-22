/**
 * The build-output SEO contract (SA-P24, P26, P29, P30): the build fails instead of a search console finding it a
 * month later. `yarn build` runs it last (`yarn seo:contract`; `.mts` so Node runs it as a module), on the files
 * GitHub Pages will serve, after every plugin has written its output.
 *
 * - `trailingSlash: true`: every page is `<route>/index.html`, so GitHub Pages 301s `/x` to `/x/` and never
 *   404s the slashed form (SA-P26).
 * - Every page: one `<title>`, one description, one self-canonical in the slashed form, no `noindex` except
 *   the 404 page and `/search`; every JSON-LD block parses (SA-P24, P29, P30).
 * - Every `sitemap.xml` URL is slashed and exists in the output.
 * - Every link on every page, the 404 page and links inside scripts included, carries exactly the `target` and `rel`
 *   the link law gives it (`src/lib/link-policy.ts`); and every product and platform link the site lists is one the
 *   policy knows as ours.
 * - The 404 page claims no address: no canonical, no `og:url`, no `hreflang`, and it stays `noindex`.
 * - Every product from Zaions has its built page under the title its words give, and a line in `llms.txt` under that
 *   title; Trizlink has neither; `/about-developer` names him as his profile record does (`ecosystemProblems`).
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

import {anchorProblem, classifyHref} from '../lib/link-policy.ts';

const PAGE_EXCEPTIONS = new Set(['404.html', 'search/index.html']);

function htmlFiles(dir: string, base = dir): string[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, base);
    return entry.name.endsWith('.html') ? [path.relative(base, full)] : [];
  });
}

const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;

/** One tag's attributes, quoted or not: minified output writes `rel=noopener` without quotes. */
function attributes(tag: string): Map<string, string> {
  const found = new Map<string, string>();
  for (const [, name = '', double, single, bare] of tag.matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    found.set(name.toLowerCase(), (double ?? single ?? bare ?? '').replace(/&amp;/g, '&'));
  }
  return found;
}

const SCRIPT = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;

/** A script's text with the escapes taken off the HTML inside its strings: `\u003ca href=\"…\"` becomes `<a href="…"`. */
const unescaped = (script: string): string => script.replace(/\\+u003c/gi, '<').replace(/\\+u003e/gi, '>').replace(/\\+(["'/])/g, '$1');

/**
 * Checks every link on one built page against the link law, in the markup and in the HTML a script holds in a string:
 * the theme's "base url" banner kept a followed link to its maker there, on the home page, until 2026-12-23.
 *
 * @param html - the page's HTML
 * @param file - its path relative to the locale's output folder
 * @returns the problems found, empty when every link obeys the law
 */
export function linkProblems(html: string, file: string): string[] {
  const scripts = [...html.matchAll(SCRIPT)].map(([, body = '']) => unescaped(body)).join('\n');
  const problemsIn = (text: string, place: string): string[] => [...text.matchAll(/<a\b([^>]*)>/gi)].flatMap(([, inside = '']) => {
    const found = attributes(inside);
    const href = found.get('href');
    if (href === undefined) return [];
    const problem = anchorProblem(href, found.get('target') ?? '', found.get('rel') ?? '');
    return problem === null ? [] : [`${file}: ${place}${problem}`];
  });
  return [...problemsIn(html.replace(SCRIPT, ''), ''), ...problemsIn(scripts, 'in a script: ')];
}

/**
 * Checks the page GitHub Pages answers with for an address that does not exist. It is nobody's address, its own
 * included: a canonical or an `og:url` naming `/404.html` would present it as a page of the site.
 *
 * @param html - the built `404.html`
 * @returns the problems found, empty when it claims nothing and stays out of search
 */
export function notFoundProblems(html: string): string[] {
  const problems: string[] = [];
  const hrefOf = (tag: string): string => attributes(tag).get('href') ?? attributes(tag).get('content') ?? '';
  for (const [tag] of html.matchAll(/<(?:link|meta)\b[^>]*>/gi)) {
    const found = attributes(tag);
    if (found.get('rel') === 'canonical') problems.push(`has a canonical, ${hrefOf(tag)}`);
    if (found.get('property') === 'og:url') problems.push(`has an og:url, ${hrefOf(tag)}`);
    if (found.has('hreflang')) problems.push(`has an hreflang alternate, ${hrefOf(tag)}`);
  }
  const robots = [...html.matchAll(/<meta\b[^>]*name=["']?robots["'\s][^>]*>/gi)].map(([tag]) => attributes(tag).get('content') ?? '');
  if (robots.length !== 1 || !/noindex/i.test(robots[0] ?? '')) problems.push(`robots is "${robots.join('" and "')}", it has to be noindex, once`);
  return problems.map((problem) => `404.html: ${problem}`);
}

/** The JSON-LD blocks of one built page, parsed; a block that does not parse is left to `pageProblems`. */
function jsonLd(html: string): Record<string, unknown>[] {
  return [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].flatMap(([, json]) => {
    try {
      return [JSON.parse(json ?? '') as Record<string, unknown>];
    } catch {
      return [];
    }
  });
}

/** A built page's `<title>` text, its character references turned back into characters. */
function titleOf(html: string): string {
  const raw = /<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
  return raw
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number(decimal)))
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

const sameList = (a: unknown, b: readonly string[]): boolean => Array.isArray(a) && a.length === b.length && a.every((item, i) => item === b[i]);

/**
 * The pages about the other products from Zaions (`src/plugins/ecosystem-pages.ts`) and the developer page, checked
 * on the built output: each roster product has its page, under the title its words give, and a line in `llms.txt`
 * naming that title and address; every address the roster gives is one the link policy knows as ours; Trizlink is in
 * neither the roster nor the pages; and `/about-developer` carries the Person from his vendored profile record, with
 * every name and profile it lists.
 *
 * @param siteDir - the site root
 * @param buildDir - the English output folder
 * @param siteUrl - the site origin
 * @returns the problems found
 */
export function ecosystemProblems(siteDir: string, buildDir: string, siteUrl: string): string[] {
  type Row = {id: string; url: string; docsUrl: string | null; platforms: Record<string, string | null>};
  const problems: string[] = [];
  const roster = JSON.parse(readFileSync(path.join(siteDir, 'src/data/ecosystem.json'), 'utf8')) as {products: Row[]};
  const llmsFile = path.join(buildDir, 'llms.txt');
  const llms = existsSync(llmsFile) ? readFileSync(llmsFile, 'utf8') : '';
  if (existsSync(path.join(siteDir, 'src/data/ecosystem-pages/en/trizlink.json')) || existsSync(path.join(buildDir, 'ecosystem/trizlink'))) {
    problems.push('ecosystem: Trizlink has a page about itself');
  }
  for (const product of roster.products) {
    if (product.id === 'trizlink') {
      problems.push('ecosystem: the vendored roster lists Trizlink itself');
      continue;
    }
    for (const href of [product.url, product.docsUrl, ...Object.values(product.platforms)]) {
      if (typeof href === 'string' && classifyHref(href) === 'third-party') {
        problems.push(`ecosystem: ${href} (${product.id}) is ours but src/lib/link-policy.ts does not list it`);
      }
    }
    const words = path.join(siteDir, 'src/data/ecosystem-pages/en', `${product.id}.json`);
    if (!existsSync(words)) {
      problems.push(`ecosystem: ${product.id} has no page written`);
      continue;
    }
    const {title} = JSON.parse(readFileSync(words, 'utf8')) as {title: string};
    const address = `${siteUrl}/ecosystem/${product.id}/`;
    const built = path.join(buildDir, 'ecosystem', product.id, 'index.html');
    if (!existsSync(built)) problems.push(`ecosystem: ${address} was not built`);
    else if (!titleOf(readFileSync(built, 'utf8')).startsWith(title)) problems.push(`ecosystem: ${address} is not titled "${title}"`);
    if (!llms.includes(`[${title}](${address})`)) problems.push(`llms.txt: no line for ${address} under "${title}"`);
  }
  const profile = JSON.parse(readFileSync(path.join(siteDir, 'src/data/owner-profile.json'), 'utf8')) as {
    person: {name: string; alternateName: string[]; sameAs: string[]};
  };
  const aboutFile = path.join(buildDir, 'about-developer', 'index.html');
  const about = existsSync(aboutFile) ? jsonLd(readFileSync(aboutFile, 'utf8')).find((node) => node['@type'] === 'AboutPage') : undefined;
  const person = about?.['mainEntity'] as {name?: unknown; alternateName?: unknown; sameAs?: unknown} | undefined;
  if (person === undefined) problems.push('about-developer: no AboutPage naming its Person');
  else if (person.name !== profile.person.name || !sameList(person.alternateName, profile.person.alternateName) || !sameList(person.sameAs, profile.person.sameAs)) {
    problems.push('about-developer: the Person differs from src/data/owner-profile.json');
  }
  return problems;
}

const isRedirectPage = (html: string): boolean => /http-equiv=["']?refresh/i.test(html);

/**
 * Checks one built page against the contract.
 *
 * @param html - the page's HTML
 * @param file - its path relative to the locale's output folder
 * @param siteUrl - the site origin; a canonical on another origin (a page sharing a sister site's words) keeps
 *   that site's URL form, so only same-origin canonicals must be slashed
 * @returns the problems found, empty when the page passes
 */
export function pageProblems(html: string, file: string, siteUrl: string): string[] {
  if (PAGE_EXCEPTIONS.has(file) || isRedirectPage(html)) return [];
  const problems: string[] = [];
  const titles = count(html, /<title[\s>]/g);
  const descriptions = count(html, /<meta[^>]+name=["']?description["']?[\s>/]/g);
  const canonicals = [...html.matchAll(/<link[^>]+rel=["']?canonical["']?[^>]*>/g)];
  if (titles !== 1) problems.push(`${titles} <title> tags`);
  if (descriptions !== 1) problems.push(`${descriptions} meta descriptions`);
  if (canonicals.length !== 1) problems.push(`${canonicals.length} canonicals`);
  const href = /href=["']?([^"'\s>]+)/.exec(canonicals[0]?.[0] ?? '')?.[1] ?? '';
  if (canonicals.length === 1 && href.startsWith(siteUrl) && !href.endsWith('/')) problems.push(`canonical ${href} is not in the slashed form`);
  if (/<meta[^>]+name=["']?robots["']?[^>]+noindex/i.test(html)) problems.push('noindex on a public page');
  for (const [, json] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json ?? '');
    } catch {
      problems.push('a JSON-LD block does not parse');
    }
  }
  return problems.map((problem) => `${file}: ${problem}`);
}

/**
 * Turns a route into the file GitHub Pages serves for it under `trailingSlash: true`.
 *
 * @param outDir - the locale's output folder
 * @param route - a route such as `/domains/health` or `/`
 * @returns the absolute path of `<route>/index.html`
 */
const servedFile = (outDir: string, route: string): string => path.join(outDir, route.replace(/^\/|\/$/g, ''), 'index.html');

/**
 * Checks one locale's output folder.
 *
 * @param params.outDir - the locale's output folder (`build` for English, `build/<locale>` otherwise)
 * @param params.prefix - the locale's path prefix (`''` or `/fr`)
 * @param params.siteUrl - the site origin
 * @param params.skip - top-level folders that belong to other locales
 * @returns the problems found
 */
export function checkLocale({outDir, prefix, siteUrl, skip}: {
  outDir: string; prefix: string; siteUrl: string; skip: ReadonlySet<string>;
}): string[] {
  const problems: string[] = [];
  const files = readdirSync(outDir, {withFileTypes: true}).flatMap((entry) => {
    if (entry.isDirectory()) return skip.has(entry.name) ? [] : htmlFiles(path.join(outDir, entry.name), outDir);
    return entry.name.endsWith('.html') ? [entry.name] : [];
  });
  for (const file of files) {
    const relative = file.split(path.sep).join('/');
    if (!relative.endsWith('index.html') && !PAGE_EXCEPTIONS.has(relative)) {
      problems.push(`${relative}: a page outside <route>/index.html is a 404 for its slashed address`);
    }
    const html = readFileSync(path.join(outDir, file), 'utf8');
    problems.push(...pageProblems(html, relative, siteUrl), ...linkProblems(html, relative), ...(relative === '404.html' ? notFoundProblems(html) : []));
  }
  const sitemap = path.join(outDir, 'sitemap.xml');
  if (existsSync(sitemap)) {
    for (const [, loc = ''] of readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
      if (!loc.startsWith(siteUrl)) continue;
      if (!loc.endsWith('/') && !/\.[a-z]+$/.test(loc)) problems.push(`sitemap: ${loc} is not in the slashed form`);
      const route = loc.slice(siteUrl.length);
      const own = route === prefix || route.startsWith(`${prefix}/`) ? route.slice(prefix.length) : null;
      if (own !== null && !/\.[a-z]+$/.test(own) && !existsSync(servedFile(outDir, own))) problems.push(`sitemap: ${loc} has no page in the output`);
    }
  }
  return problems.map((problem) => `${prefix || '/'} ${problem}`);
}

/** One line per fault, with the first place it was found and how many more have it: a navbar link is wrong on every page at once. */
function grouped(problems: readonly string[]): string[] {
  const places = new Map<string, string[]>();
  for (const problem of problems) {
    const [, where = '', what = problem] = /^(.*?): ([\s\S]*)$/.exec(problem) ?? [];
    places.set(what, [...(places.get(what) ?? []), where]);
  }
  return [...places].map(([what, [first = '', ...more]]) => `${first && `${first}: `}${what}${more.length > 0 ? ` (and in ${more.length} more)` : ''}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  // The site root is the nearest folder above this file holding docusaurus.config.ts (plugins/ or src/plugins/).
  let siteDir = path.dirname(fileURLToPath(import.meta.url));
  while (!existsSync(path.join(siteDir, 'docusaurus.config.ts')) && path.dirname(siteDir) !== siteDir) siteDir = path.dirname(siteDir);
  const config = readFileSync(path.join(siteDir, 'docusaurus.config.ts'), 'utf8');
  const siteUrl = /const SITE_URL\s*=[^\n]*?'(https?:\/\/[^']+)'/.exec(config)?.[1] ?? '';
  const problems: string[] = [];
  if (!/^\s*trailingSlash: true,/m.test(config)) problems.push('trailingSlash must be true: GitHub Pages 404s the slashed form otherwise');
  // Every product and platform the site links to must be one the link policy knows as ours, or it ships nofollow.
  const roster = JSON.parse(readFileSync(path.join(siteDir, 'src/data/ecosystem.json'), 'utf8')) as {products: {url: string}[]};
  const platforms = [...readFileSync(path.join(siteDir, 'src/data/platforms.ts'), 'utf8').matchAll(/href: '(https?:\/\/[^']+)'/g)].map((m) => m[1] ?? '');
  for (const url of [...roster.products.map((product) => product.url), ...platforms]) {
    if (classifyHref(url) === 'third-party') problems.push(`link policy: ${url} is ours but src/lib/link-policy.ts does not list it`);
  }
  const buildDir = path.join(siteDir, 'build');
  problems.push(...ecosystemProblems(siteDir, buildDir, siteUrl));
  const i18nDir = path.join(siteDir, 'i18n');
  const locales = existsSync(i18nDir) ? readdirSync(i18nDir).filter((locale) => locale !== 'en') : [];
  const builtLocales = locales.filter((locale) => existsSync(path.join(buildDir, locale, 'index.html')));
  const skip = new Set(locales);
  problems.push(...checkLocale({outDir: buildDir, prefix: '', siteUrl, skip}));
  for (const locale of builtLocales) {
    problems.push(...checkLocale({outDir: path.join(buildDir, locale), prefix: `/${locale}`, siteUrl, skip: new Set()}));
  }
  if (problems.length > 0) {
    process.stderr.write(`seo-contract: ${problems.length} problem(s)\n${grouped(problems).slice(0, 60).join('\n')}\n`);
    process.exit(1);
  }
  process.stdout.write(`seo-contract: ${1 + builtLocales.length} locale(s) pass\n`);
}
