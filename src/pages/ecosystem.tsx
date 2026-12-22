import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import EcosystemViews, { isView, type EcosystemView } from '../components/ecosystem/EcosystemViews';
import { useProductLines } from '../components/ecosystem/useProductLines';
import styles from '../components/ecosystem/ecosystem.module.css';
import { PRODUCTS } from '../data/ecosystem';
import { personRef } from '../data/owner';

/**
 * `/ecosystem`: every product from Zaions but Trizlink, his main products first in his order, then the rest by name,
 * as cards (the default, a bare address), a list or a table (`?view=list`, `?view=table`).
 *
 * The built page is the cards. A shared `?view=` address shows its view once the page has loaded in the browser, so
 * the first render always matches the built HTML.
 */
export default function Ecosystem(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const isBrowser = useIsBrowser();
  const { search } = useLocation();
  const history = useHistory();
  const lineOf = useProductLines();
  const asked = new URLSearchParams(search).get('view');
  const view: EcosystemView = isBrowser && isView(asked) ? asked : 'grid';
  const url = `${siteConfig.url}/ecosystem/`;
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${url}#products`,
    name: 'Products from Zaions',
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: product.kind === 'developer'
        ? { '@type': 'WebPage', name: product.name, url: product.url, about: personRef }
        : { '@type': 'SoftwareApplication', name: product.name, url: product.url, description: lineOf(product.id), creator: personRef },
    })),
  };
  return (
    <Layout
      title="Products from Zaions, all made by Trizlink's team"
      description="Trizlink's team at Zaions also makes a family app, lab software, a resume builder, a video extension, cleanup tools and more. Each has its own site here."
    >
      <Head><script type="application/ld+json">{JSON.stringify(list)}</script></Head>
      <main className={`container margin-vert--lg ${styles.page}`}>
        <Heading as="h1">Products from Zaions</Heading>
        <p className={styles.lead}>
          Trizlink is one of {PRODUCTS.length + 1} products from Zaions, all built by Ahsan Mahmood. The ones he counts as
          his main work come first.
        </p>
        <EcosystemViews
          products={PRODUCTS}
          view={view}
          onView={(next) => {
            /* A view is not a step back: the address changes in place, and the page stays where it is. */
            history.replace({ search: next === 'grid' ? '' : `?view=${next}` });
          }}
        />
        <div className={styles.prose}>
          <Heading as="h2" id="who">Who builds them</Heading>
          <p>
            One developer started all of these. <Link to="/about-developer/">His page</Link> says why Trizlink exists and
            how these docs are kept true.
          </p>
        </div>
      </main>
    </Layout>
  );
}
