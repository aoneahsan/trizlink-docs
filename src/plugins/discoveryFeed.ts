import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, sep } from 'node:path';

import type { BlogContent } from '@docusaurus/plugin-content-blog';
import type { LoadedContent } from '@docusaurus/plugin-content-docs';
import type { AllContent, LoadContext, Plugin } from '@docusaurus/types';

import { languageOf, SOURCE } from '../lib/languages.ts';

type FeedItem = {
  title: string;
  description: string;
  permalink: string;
  updatedAt: Date;
  /** The section a page lives in, from its first path segment (search audit SA-P05, 2026-10-30). */
  category: string;
};

/** What the readable `/feed` and `/sitemap` pages receive (`usePluginData('discovery-feed')`). */
export type DiscoveryFeedData = {
  items: { title: string; description: string; permalink: string; updatedAt: string; category: string }[];
  /** How many of the items are blog posts: none until the first post is published. */
  posts: number;
  /** The sections by name, each with the places of its pages in `items`, by title. Sorted once, here: a browser may order a language's letters differently from the build. */
  sections: { name: string; isBlog: boolean; items: number[] }[];
};

type DiscoveryFeedOptions = {
  description: string;
  /** A section's name under its folder, as the sidebar shows it. A page outside these folders is in `overview`. */
  sections: Readonly<Record<string, string>> & { readonly overview: string };
};

/** Which section a page is in: the first folder of its path, after the language's own. */
type CategoryOf = (permalink: string) => string;

function categories(baseUrl: string, sections: DiscoveryFeedOptions['sections']): CategoryOf {
  return (permalink) => sections[permalink.slice(baseUrl.length).split('/')[0] ?? ''] ?? sections.overview;
}

export default function discoveryFeed(
  context: LoadContext,
  rawOptions: unknown,
): Plugin {
  const options = discoveryFeedOptions(rawOptions);
  const language = languageOf(context.i18n.currentLocale);
  const categoryOf = categories(context.baseUrl, options.sections);
  /* A translation is built once before it is committed. Until then git has no day for its pages, and they count as changed today. */
  const undated = language.code === SOURCE ? null : new Date();
  let items: FeedItem[] = [];
  return {
    name: 'discovery-feed',
    allContentLoaded({ allContent, actions }) {
      const docs = docsFeedItems(allContent, categoryOf, undated);
      if (docs.length === 0) {
        throw new Error('discovery-feed: no dated documentation pages were found');
      }
      const posts = blogFeedItems(allContent, categoryOf);
      items = sortNewestFirst([...docs, ...posts]);
      const data: DiscoveryFeedData = {
        items: items.map((item) => ({ ...item, updatedAt: item.updatedAt.toISOString() })),
        posts: posts.length,
        sections: bySection(items, language.tag).map(({ name, items: places }) => ({ name, isBlog: name === options.sections['blog'], items: places })),
      };
      actions.setGlobalData(data);
    },
    async postBuild({ outDir, siteConfig }) {
      await assertNoLocalPaths(outDir, context.siteDir);
      const siteUrl = new URL(siteConfig.baseUrl, siteConfig.url).toString();
      await writeFile(
        join(outDir, 'feed.xml'),
        renderFeed(items, {
          title: siteConfig.title,
          description: options.description,
          siteUrl,
          language: language.code,
        }),
        'utf8',
      );
    },
  };
}

/** The sections in the language's own order, and in each the places of its items by title. */
function bySection(items: readonly FeedItem[], tag: string): { name: string; items: number[] }[] {
  const titleAt = (place: number): string => items[place]?.title ?? '';
  return [...new Set(items.map((item) => item.category))]
    .sort((a, b) => a.localeCompare(b, tag))
    .map((name) => ({
      name,
      items: items.flatMap((item, place) => (item.category === name ? [place] : [])).sort((a, b) => titleAt(a).localeCompare(titleAt(b), tag)),
    }));
}

async function assertNoLocalPaths(outDir: string, siteDir: string): Promise<void> {
  const jsDir = join(outDir, 'assets', 'js');
  const forms = [siteDir.split(sep).join('/'), siteDir.split(sep).join('\\\\')];
  for (const file of (await readdir(jsDir)).filter((name) => name.endsWith('.js'))) {
    const source = await readFile(join(jsDir, file), 'utf8');
    if (forms.some((form) => source.includes(form))) {
      throw new Error(`discovery-feed: ${file} contains the local site path`);
    }
  }
}

function discoveryFeedOptions(value: unknown): DiscoveryFeedOptions {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('description' in value) ||
    typeof value.description !== 'string' ||
    value.description.trim() === ''
  ) {
    throw new Error('discovery-feed: description must be a non-empty string');
  }
  const sections = 'sections' in value ? (value.sections as Record<string, unknown> | null) : null;
  if (typeof sections?.['overview'] !== 'string' || Object.values(sections).some((name) => typeof name !== 'string' || name.trim() === '')) {
    throw new Error('discovery-feed: sections must name every section, overview included');
  }
  return { description: value.description, sections: sections as DiscoveryFeedOptions['sections'] };
}

function docsFeedItems(allContent: AllContent, categoryOf: CategoryOf, undated: Date | null): FeedItem[] {
  const instances = allContent['docusaurus-plugin-content-docs'] ?? {};
  const items = Object.values(instances).flatMap((raw) => {
    const content = raw as LoadedContent;
    const versions = content.loadedVersions.filter((version) => version.isLast);
    return versions.flatMap((version) =>
      version.docs.flatMap((doc) => {
        if (doc.draft || doc.unlisted) return [];
        const frontMatter = doc.frontMatter as {
          last_update?: { date?: Date | string };
        };
        const updatedAt = parseDate(frontMatter.last_update?.date ?? doc.lastUpdatedAt) ?? undated;
        return updatedAt
          ? [{
              title: doc.title,
              description: doc.description,
              permalink: doc.permalink,
              updatedAt,
              category: categoryOf(doc.permalink),
            }]
          : [];
      }),
    );
  });
  return sortNewestFirst(items);
}

/**
 * The blog posts the blog plugin loaded, each dated by the day it was published. Drafts are already gone from a
 * production build; an unlisted post stays out, as it does from the blog's own lists. Empty while the blog is off.
 *
 * @param allContent - every plugin's loaded content
 * @param categoryOf - which section a page is in
 * @returns one item per listed post, in the Blog section
 */
function blogFeedItems(allContent: AllContent, categoryOf: CategoryOf): FeedItem[] {
  const instances = (allContent['docusaurus-plugin-content-blog'] ?? {}) as Record<string, BlogContent | undefined>;
  return Object.values(instances)
    .flatMap((content) => content?.blogPosts ?? [])
    .filter((post) => !post.metadata.unlisted)
    .flatMap(({ metadata }) => {
      const updatedAt = parseDate(metadata.date);
      return updatedAt
        ? [{
            title: metadata.title,
            description: metadata.description,
            permalink: metadata.permalink,
            updatedAt,
            category: categoryOf(metadata.permalink),
          }]
        : [];
    });
}

function sortNewestFirst(items: FeedItem[]): FeedItem[] {
  return items.sort(
    (left, right) =>
      right.updatedAt.getTime() - left.updatedAt.getTime() ||
      left.permalink.localeCompare(right.permalink),
  );
}

function renderFeed(
  items: FeedItem[],
  site: { title: string; description: string; siteUrl: string; language: string },
): string {
  const newest = items[0];
  if (!newest) throw new Error('discovery-feed: refusing to render an empty feed');
  const entries = items
    .map((item) => {
      const permalink = new URL(item.permalink, site.siteUrl).toString();
      return `    <item>
      <title>${xml(item.title)}</title>
      <link>${xml(permalink)}</link>
      <guid isPermaLink="true">${xml(permalink)}</guid>
      <pubDate>${item.updatedAt.toUTCString()}</pubDate>
      <category>${xml(item.category)}</category>
      <description><![CDATA[${cdata(item.description)}]]></description>
    </item>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.title)}</title>
    <link>${xml(site.siteUrl)}</link>
    <description><![CDATA[${cdata(site.description)}]]></description>
    <language>${xml(site.language)}</language>
    <lastBuildDate>${newest.updatedAt.toUTCString()}</lastBuildDate>
    <atom:link href="${xml(new URL('feed.xml', site.siteUrl).toString())}" rel="self" type="application/rss+xml" />
${entries}
  </channel>
</rss>
`;
}

function parseDate(value: Date | string | number | null | undefined): Date | null {
  if (value === null || value === undefined || value === '') return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function xml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function cdata(value: string): string {
  return value.replaceAll(']]>', ']]]]><![CDATA[>');
}
