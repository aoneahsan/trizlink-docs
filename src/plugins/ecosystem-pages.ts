import { readFile, readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

import type { LoadContext, Plugin } from '@docusaurus/types';

/* The extension is named: Docusaurus loads plugins in Node, where a bare '../data/ecosystem' finds the vendored
   ecosystem.json beside the module first and every export reads undefined. */
import { OWN_PRODUCT_ID, PRODUCTS } from '../data/ecosystem.ts';
import { SOURCE } from '../lib/languages.ts';
import { productIn, wordsIn, wordsPath } from '../lib/words.ts';

/** One product's page as these docs write it in English (`src/data/ecosystem-pages/en/<id>.json`), from their own angle. */
interface PageCopy {
  /** The card line the band and `/ecosystem` print. */
  readonly line: string;
  readonly title: string;
  readonly description: string;
  /** The day these words last changed. */
  readonly updated: string;
  readonly intro: string;
  readonly sections: readonly { readonly heading: string; readonly body: string }[];
  /** Fact ids from the product's vendored facts, in the order the page shows them. */
  readonly facts: readonly string[];
}

interface Fact {
  readonly id: string;
  readonly text: string;
  readonly checked: string;
}

/** What one product page receives as its `page` prop. */
export interface ProductPageData {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly intro: string;
  readonly sections: readonly { readonly heading: string; readonly body: string }[];
  readonly facts: readonly Fact[];
  /** The newest check among the facts shown: the date the page states. */
  readonly checked: string;
}

/** What every page can read (`usePluginData('ecosystem-pages')`): each product's card line, title and address. */
export interface EcosystemPagesData {
  readonly pages: readonly {
    readonly id: string;
    readonly line: string;
    readonly title: string;
    readonly description: string;
    readonly path: string;
  }[];
}

interface Loaded {
  readonly pages: readonly (ProductPageData & { readonly line: string; readonly modified: string })[];
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** What `loadContent` hands Docusaurus comes back to `contentLoaded` typed as unknown; this checks it is still ours. */
const isLoaded = (content: unknown): content is Loaded =>
  typeof content === 'object' && content !== null && 'pages' in content && Array.isArray(content.pages);

/** Where a product's page lives. */
export const productPath = (id: string): string => `/ecosystem/${id}/`;

const latest = (dates: readonly string[]): string => [...dates].sort().at(-1) ?? '';

/**
 * The problems with one product's page, if any: the limits its words were written to (a title that is 30 to 60
 * characters in search with the site's name behind it, a description of 140 to 160, a card line of 120 at most), three
 * question headings, and facts the roster holds.
 *
 * @param suffix - what the site puts behind every English page's title, ` | Trizlink Docs`
 */
function problemsWith(id: string, copy: PageCopy, facts: readonly Fact[], suffix: string): string[] {
  const problems: string[] = [];
  const text = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';
  for (const field of ['line', 'title', 'description', 'intro'] as const) {
    if (!text(copy[field])) problems.push(`${id}: ${field} is empty`);
  }
  if (!text(copy.updated) || !DAY.test(copy.updated)) problems.push(`${id}: updated is not a YYYY-MM-DD day`);
  const title = copy.title.length + suffix.length;
  if (title < 30 || title > 60) problems.push(`${id}: title is ${title} characters with "${suffix}" (30 to 60)`);
  if (copy.description.length < 140 || copy.description.length > 160) problems.push(`${id}: description is ${copy.description.length} characters (140 to 160)`);
  if (copy.line.length > 120) problems.push(`${id}: line is ${copy.line.length} characters (120 at most)`);
  if (!Array.isArray(copy.sections) || copy.sections.length !== 3) problems.push(`${id}: three question sections expected`);
  for (const section of copy.sections ?? []) {
    if (!text(section.heading) || !section.heading.endsWith('?')) problems.push(`${id}: "${section.heading}" is not a question`);
    if (!text(section.body)) problems.push(`${id}: "${section.heading}" has no answer`);
  }
  if (!Array.isArray(copy.facts) || copy.facts.length < 3) problems.push(`${id}: three facts at least`);
  if (new Set(copy.facts).size !== copy.facts.length) problems.push(`${id}: a fact is shown twice`);
  for (const factId of copy.facts) {
    if (!facts.some((fact) => fact.id === factId)) problems.push(`${id}: fact ${factId} is not in the vendored roster`);
  }
  return problems;
}

async function readJson<T>(file: string): Promise<T> {
  return JSON.parse(await readFile(file, 'utf8')) as T;
}

/**
 * `/ecosystem/<product>/`: one page per product from Zaions, written from these docs' own angle (record
 * `ecosystem/angles.json`, key `trizlink-docs`), with the facts the roster checked on that product's own pages.
 *
 * 🔴 THE BUILD STOPS ON ANY GAP: a product with no page or no facts, a page for a product the roster does not list
 * (Trizlink's own included), a fact id the roster lacks, or words past the limits they were written to. A page that
 * is missing is never filled with a stand-in.
 *
 * In another language a page has the same facts, checked on the same days, and the words of
 * `i18n/<code>/words/ecosystem/<id>.json`; `yarn lang:check` says which are missing.
 */
export default function ecosystemPages(context: LoadContext): Plugin {
  const code = context.i18n.currentLocale;
  const vcs = context.siteConfig.future.experimental_vcs;
  const pagesDir = join(context.siteDir, 'src', 'data', 'ecosystem-pages', 'en');
  const factsDir = join(context.siteDir, 'src', 'data', 'ecosystem-facts');
  /* A generated file as the bundle names it, under the `@generated` alias as Docusaurus's own plugins name theirs:
     its path on the build machine would ship in main.js, and the discovery-feed build check refuses that. */
  const generated = (file: string): string => `@generated/${relative(context.generatedFilesDir, file).split(sep).join('/')}`;
  /** The file a product's words stand in, in the language being built, from the site's root. */
  const wordsFile = (id: string): string => (code === SOURCE ? `src/data/ecosystem-pages/en/${id}.json` : wordsPath(`ecosystem/${id}`, code));
  /** The day a product's words last changed: the English page states it; a translation's is the day git has for its file. */
  const wordsChanged = async (id: string, english: string): Promise<string> => {
    if (code === SOURCE) return english;
    const change = await vcs.getFileLastUpdateInfo(join(context.siteDir, wordsFile(id)));
    return change === null ? english : new Date(change.timestamp).toISOString().slice(0, 10);
  };
  return {
    name: 'ecosystem-pages',
    getPathsToWatch() {
      return [join(pagesDir, '*.json'), join(factsDir, '*.json'), join(context.siteDir, wordsPath('ecosystem/*', code))];
    },
    async loadContent() {
      const written = (await readdir(pagesDir)).filter((name) => name.endsWith('.json')).map((name) => name.slice(0, -5));
      const listed = new Set(PRODUCTS.map((product) => product.id));
      const suffix = ` | ${wordsIn<{ title: string }>('site', SOURCE).title}`;
      const problems: string[] = written
        .filter((id) => !listed.has(id))
        .map((id) => (id === OWN_PRODUCT_ID ? `${id}: Trizlink never has a page about itself` : `${id}: a page for a product the roster does not list`));
      const pages: Loaded['pages'][number][] = [];
      for (const product of PRODUCTS) {
        if (!written.includes(product.id)) {
          problems.push(`${product.id}: no page written`);
          continue;
        }
        const copy = await readJson<PageCopy>(join(pagesDir, `${product.id}.json`));
        const { facts: all } = await readJson<{ facts: Fact[] }>(join(factsDir, `${product.id}.json`));
        const found = problemsWith(product.id, copy, all, suffix);
        problems.push(...found);
        if (found.length > 0) continue;
        const words = productIn(product.id, code);
        const facts = copy.facts.map((id): Fact => ({ id, text: words.facts[id] ?? '', checked: all.find((fact) => fact.id === id)?.checked ?? '' }));
        const checked = latest(facts.map((fact) => fact.checked));
        pages.push({ id: product.id, ...words, facts, checked, modified: latest([await wordsChanged(product.id, copy.updated), checked]) });
      }
      if (problems.length > 0) throw new Error(`ecosystem-pages:\n${problems.join('\n')}`);
      return { pages };
    },
    async contentLoaded({ content, actions }) {
      if (!isLoaded(content)) throw new Error('ecosystem-pages: the loaded pages did not reach contentLoaded');
      const data: EcosystemPagesData = {
        pages: content.pages.map(({ id, line, title, description }) => ({ id, line, title, description, path: productPath(id) })),
      };
      actions.setGlobalData(data);
      for (const { line: _line, modified, ...page } of content.pages) {
        const module = await actions.createData(`${page.id}.json`, JSON.stringify(page satisfies ProductPageData));
        actions.addRoute({
          path: `${context.baseUrl}${productPath(page.id).slice(1)}`,
          component: '@site/src/components/ecosystem/ProductPage.tsx',
          exact: true,
          modules: { page: generated(module) },
          /* The sitemap's lastmod: the day the words or the newest fact changed, never the build's. */
          metadata: { sourceFilePath: wordsFile(page.id), lastUpdatedAt: Date.parse(`${modified}T12:00:00Z`) },
        });
      }
    },
  };
}
