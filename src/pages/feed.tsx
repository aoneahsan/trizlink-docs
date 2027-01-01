import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import { usePluginData } from '@docusaurus/useGlobalData';

import Sentence from '../components/Sentence';
import { attributesFor } from '../lib/link-policy';
import type { DiscoveryFeedData } from '../plugins/discoveryFeed';

/**
 * `/feed` — the readable twin of `/feed.xml` (fleet sitemap/feed law; search audit SA-P05, 2026-10-30). GitHub Pages
 * answered `/feed` with the XML file itself, so there was no page a person could read. Same items, same order, from
 * the one plugin that writes the XML, so the two can never disagree.
 */
export default function FeedPage(): ReactNode {
  const { items, posts } = usePluginData('discovery-feed') as DiscoveryFeedData;
  // Once the blog has posts they share this list, each dated by the day it was published.
  const description = posts > 0
    ? translate({ id: 'feed.description.posts', message: 'Every Trizlink documentation page and blog post with the day it last changed, newest first. Read the list here, or follow /feed.xml in an RSS reader to see each change.', description: 'Feed: the text under the title in search results, once the blog has posts' })
    : translate({ id: 'feed.description', message: 'Every Trizlink documentation page with the day it last changed, newest first. Read the list here, or follow /feed.xml in an RSS reader to see each change.', description: 'Feed: the text under the title in search results' });
  const lede = posts > 0
    ? translate({ id: 'feed.lede.posts', message: 'Every documentation page and blog post, newest change first. Subscribe with <xml>/feed.xml</xml>.', description: 'Feed: the first line, once the blog has posts. <xml> is a link to the file' })
    : translate({ id: 'feed.lede', message: 'Every documentation page, newest change first. Subscribe with <xml>/feed.xml</xml>.', description: 'Feed: the first line. <xml> is a link to the file' });
  return (
    <Layout title={translate({ id: 'feed.title', message: 'What changed in these docs', description: 'Feed: the title in the browser’s tab and in search results' })} description={description}>
      <main className="container margin-vert--lg">
        <h1>{translate({ id: 'feed.heading', message: 'Feed', description: 'Feed: the page’s heading' })}</h1>
        <p>
          <Sentence text={lede} parts={{ xml: (words) => <Link href="pathname:///feed.xml" {...attributesFor('/feed.xml')}>{words}</Link> }} />
        </p>
        <ol>
          {items.map((item) => (
            <li key={item.permalink} className="margin-bottom--md">
              <Link to={item.permalink}><strong>{item.title}</strong></Link>
              {' · '}
              <span>{item.category}</span>
              {' · '}
              <time dateTime={item.updatedAt}>{item.updatedAt.slice(0, 10)}</time>
              <div>{item.description}</div>
            </li>
          ))}
        </ol>
      </main>
    </Layout>
  );
}
