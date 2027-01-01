import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import { usePluginData } from '@docusaurus/useGlobalData';

import Sentence from '../components/Sentence';
import { PRODUCTS_TITLE } from '../components/ecosystem/labels';
import { attributesFor } from '../lib/link-policy';
import type { DiscoveryFeedData } from '../plugins/discoveryFeed';
import type { EcosystemPagesData } from '../plugins/ecosystem-pages';
import { BLOG_PATH } from '../data/blog';

/**
 * `/sitemap` — the readable twin of `/sitemap.xml` (search audit SA-P05, 2026-10-30): every documentation page,
 * grouped by section. Built from the same plugin data as `/feed`, so a page that exists is listed in both. The pages
 * about the other products from Zaions come from the plugin that builds them, so each one is listed here too.
 */
export default function SitemapPage(): ReactNode {
  const { items, posts, sections } = usePluginData('discovery-feed') as DiscoveryFeedData;
  const { pages } = usePluginData('ecosystem-pages') as EcosystemPagesData;
  const description = posts > 0
    ? translate({ id: 'sitemap.description.posts', message: 'Every Trizlink documentation page and blog post, grouped by section so you can find one by eye: features, guides, developer pages and comparisons. XML at /sitemap.xml.', description: 'Sitemap: the text under the title in search results, once the blog has posts' })
    : translate({ id: 'sitemap.description', message: 'Every Trizlink documentation page, grouped by section so you can find one by eye: features, guides, developer pages and comparisons. XML at /sitemap.xml.', description: 'Sitemap: the text under the title in search results' });
  return (
    <Layout title={translate({ id: 'sitemap.title', message: 'Sitemap: every page in these docs', description: 'Sitemap: the title in the browser’s tab and in search results' })} description={description}>
      <main className="container margin-vert--lg">
        <h1>{translate({ id: 'sitemap.heading', message: 'Sitemap', description: 'Sitemap: the page’s heading' })}</h1>
        <p>
          {/* One file at the site's root names the pages of every language, so its address never takes a language. */}
          <Sentence
            text={translate({ id: 'sitemap.lede', message: 'Every page of this documentation, by section. Search engines read <xml>/sitemap.xml</xml>.', description: 'Sitemap: the first line. <xml> is a link to the file' })}
            parts={{ xml: (words) => <Link href="pathname:///sitemap.xml" autoAddBaseUrl={false} {...attributesFor('/sitemap.xml')}>{words}</Link> }}
          />
        </p>
        {sections.map(({ name, isBlog, items: places }) => (
          <section key={name} className="margin-bottom--lg">
            {/* The Blog heading leads to the blog's own page, which lists every post. */}
            <h2>{isBlog ? <Link to={BLOG_PATH}>{name}</Link> : name}</h2>
            <ul>
              {places.flatMap((place) => items[place] ?? []).map((item) => (
                <li key={item.permalink}>
                  <Link to={item.permalink}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="margin-bottom--lg">
          <h2><Link to="/ecosystem/">{PRODUCTS_TITLE}</Link></h2>
          <ul>
            {pages.map((page) => (
              <li key={page.id}>
                <Link to={page.path}>{page.title}</Link>
              </li>
            ))}
            <li><Link to="/about-developer/">{translate({ id: 'about.link', message: 'About the developer', description: 'The link to the page about the developer of Trizlink' })}</Link></li>
          </ul>
        </section>
      </main>
    </Layout>
  );
}
