import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, sep } from 'node:path';

import type { BlogContent } from '@docusaurus/plugin-content-blog';
import type { LoadedContent } from '@docusaurus/plugin-content-docs';
import type { AllContent, LoadContext, Plugin } from '@docusaurus/types';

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
};

/** Section names as the sidebar shows them. A page outside these folders is "Overview". */
const CATEGORY: Record<string, string> = {
  'getting-started': 'Getting started',
  features: 'Features',
  account: 'Your account',
  developers: 'Developers',
  compare: 'Moving to Trizlink',
  'white-label': 'White-label and licensing',
  guides: 'Guides',
  about: 'About',
  blog: 'Blog',
};

function categoryOf(permalink: string): string {
  const first = permalink.split('/').filter(Boolean)[0] ?? '';
  return CATEGORY[first] ?? 'Overview';
}

type DiscoveryFeedOptions = {
  description: string;
};

export default function discoveryFeed(
  context: LoadContext,
  rawOptions: unknown,
): Plugin {
  const options = discoveryFeedOptions(rawOptions);
  let items: FeedItem[] = [];
  return {
    name: 'discovery-feed',
    allContentLoaded({ allContent, actions }) {
      const docs = docsFeedItems(allContent);
      if (docs.length === 0) {
        throw new Error('discovery-feed: no dated documentation pages were found');
      }
      const posts = blogFeedItems(allContent);
      items = sortNewestFirst([...docs, ...posts]);
      const data: DiscoveryFeedData = {
        items: items.map((item) => ({ ...item, updatedAt: item.updatedAt.toISOString() })),
        posts: posts.length,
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
        }),
        'utf8',
      );
    },
  };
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
  return { description: value.description };
}

function docsFeedItems(allContent: AllContent): FeedItem[] {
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
        const updatedAt = parseDate(frontMatter.last_update?.date ?? doc.lastUpdatedAt);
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
 * @returns one item per listed post, in the Blog section
 */
function blogFeedItems(allContent: AllContent): FeedItem[] {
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
  site: { title: string; description: string; siteUrl: string },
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
    <language>en</language>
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
