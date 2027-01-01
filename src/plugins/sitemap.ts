import type { PluginOptions } from '@docusaurus/plugin-sitemap';
import { flattenRoutes } from '@docusaurus/utils';

import { lastChanges, linesWithDays, newest } from '../lib/history.ts';
import { ONLINE, prefixOf, SOURCE } from '../lib/languages.ts';
import { translationOf } from '../lib/translation/places.ts';
import { buildLanguage, factsChecked } from '../lib/words.ts';

type CreateSitemapItems = NonNullable<PluginOptions['createSitemapItems']>;
type Item = Awaited<ReturnType<CreateSitemapItems>>[number] & { readonly links?: readonly { readonly lang: string; readonly url: string }[] };

/** Finds the day a page's words last changed in one language. */
type DayOf = (page: { readonly path: string; readonly file: string | undefined; readonly lastmod: string | null | undefined }) => string | undefined;

/**
 * The pages made of code: where their words stand besides the page itself. `texts` is what the ids of its texts in
 * `code.json` begin with, `words` a file of words.
 */
const CODE_PAGES: Readonly<Record<string, { readonly texts?: string; readonly words?: string }>> = {
  'src/pages/index.tsx': { texts: 'home.', words: 'src/data/words/home-guide.json' },
  'src/pages/about-developer.tsx': { texts: 'about.' },
  'src/pages/apps.tsx': { words: 'src/data/words/platforms.json' },
  'src/pages/ecosystem.tsx': { texts: 'ecosystem.' },
  'src/pages/feed.tsx': { texts: 'feed.' },
  'src/pages/sitemap.tsx': { texts: 'sitemap.' },
};

/* Five of them, and the day their English words last changed. Their text moved on 1 January 2027 to where every language
   can have its own, so git names that day for a page on which a reader finds nothing new. From the next change on, git's
   day counts again. */
const WORDS_MOVED = '2027-01-01';
const WORDS_DAY: Readonly<Record<string, string>> = {
  '/about-developer/': '2026-12-31',
  '/apps/': '2026-12-31',
  '/ecosystem/': '2026-12-31',
  '/feed/': '2026-12-22',
  '/sitemap/': '2026-12-22',
};

/** The English day is the one Docusaurus found, from the page's own `last_update` or from git, and its words file's. */
function englishDays(): DayOf {
  const changes = lastChanges('src/data/words');
  return ({ path, file = '', lastmod }) => {
    const day = newest([lastmod, changes.get(CODE_PAGES[file]?.words ?? '')?.day]);
    return day === WORDS_MOVED ? (WORDS_DAY[path] ?? day) : day;
  };
}

/** A translation's day is the one git has for its file; for a page made of code, for the texts of that page. */
function translatedDays(code: string): DayOf {
  const changes = lastChanges(`i18n/${code}`);
  const dayOfFile = (english: string): string | undefined => changes.get(translationOf(english, code) ?? '')?.day;
  let id = '';
  const texts = linesWithDays(`i18n/${code}/code.json`).flatMap(({ text, day }) => {
    id = /^\s*"(.+)": \{$/.exec(text)?.[1] ?? id;
    return /^\s*"message":/.test(text) ? [{ id, day }] : [];
  });
  return ({ file = '' }) => {
    const page = CODE_PAGES[file];
    if (page !== undefined) return newest([...texts.filter((text) => page.texts !== undefined && text.id.startsWith(page.texts)).map(({ day }) => day), dayOfFile(page.words ?? '')]);
    const product = /^src\/data\/ecosystem-pages\/en\/(.+)\.json$/.exec(file)?.[1];
    return newest([dayOfFile(file), product && factsChecked(product)]);
  };
}

/**
 * `/sitemap.xml`: every public page in every language that is online, with the day its words last changed there and the
 * addresses of its other languages.
 *
 * It is one file at the root, where `robots.txt` names it. Docusaurus builds the languages one after the other, English
 * first, and asks each build for its pages: the English one answers for all of them and the others say nothing. An
 * online language has every page (`yarn lang:check` stops the build otherwise), so its addresses are the English ones
 * behind its code, and `yarn seo:contract` looks each of them up in the finished build.
 */
export const createSitemapItems: CreateSitemapItems = async ({ defaultCreateSitemapItems, siteConfig, routes }) => {
  if (buildLanguage().code !== SOURCE) return [];
  const files = new Map(flattenRoutes(routes).map((route) => [route.path.replace(/\/?$/, '/'), route.metadata?.sourceFilePath]));
  const pages = (await defaultCreateSitemapItems({ siteConfig, routes })).map((item) => ({ item, path: item.url.slice(siteConfig.url.length) }));
  const addressIn = (path: string, code: string): string => `${siteConfig.url}${prefixOf(code)}${path}`;

  return ONLINE.flatMap(({ code }) => {
    const dayOf = code === SOURCE ? englishDays() : translatedDays(code);
    const days = new Map(pages.map(({ item, path }) => [path, dayOf({ path, file: files.get(path), lastmod: item.lastmod })]));
    return pages.map(({ item, path }): Item => {
      /* A list of pages that has no file, such as /features/, changes when a page below it does. */
      const day = days.get(path) ?? newest([...days].filter(([other]) => other !== path && other.startsWith(path)).map(([, other]) => other));
      const links = ONLINE.length === 1 ? undefined : [...ONLINE.map((language) => ({ lang: language.code, url: addressIn(path, language.code) })), { lang: 'x-default', url: addressIn(path, SOURCE) }];
      return { ...item, url: addressIn(path, code), lastmod: day, ...(links && { links }) };
    });
  });
};
