import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { useHistory, useLocation } from '@docusaurus/router';
import { usePluralForm } from '@docusaurus/theme-common';
import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import Sentence from '../components/Sentence';
import EcosystemViews, { isView, type EcosystemView } from '../components/ecosystem/EcosystemViews';
import { PRODUCTS_TITLE } from '../components/ecosystem/labels';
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
  const { selectMessage } = usePluralForm();
  const isBrowser = useIsBrowser();
  const { search } = useLocation();
  const history = useHistory();
  const lineOf = useProductLines();
  const asked = new URLSearchParams(search).get('view');
  const view: EcosystemView = isBrowser && isView(asked) ? asked : 'grid';
  const url = useBaseUrl('/ecosystem/', { absolute: true });
  const count = PRODUCTS.length + 1;
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${url}#products`,
    name: PRODUCTS_TITLE,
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
      title={translate({ id: 'ecosystem.headTitle', message: 'Products from Zaions, by Trizlink’s team', description: 'Products from Zaions: the title in the browser’s tab and in search results' })}
      description={translate({ id: 'ecosystem.description', message: 'Trizlink’s team at Zaions also makes a family app, lab software, a resume builder, a video extension, cleanup tools and more. Each has its own site here.', description: 'Products from Zaions: the text under the title in search results' })}
    >
      <Head><script type="application/ld+json">{JSON.stringify(list)}</script></Head>
      <main className={`container margin-vert--lg ${styles.page}`}>
        <Heading as="h1">{PRODUCTS_TITLE}</Heading>
        <p className={styles.lead}>
          {/* English says the same for every number here; a language that does not writes its forms one after the other, with | between them. */}
          {selectMessage(count, translate(
            { id: 'ecosystem.lede.plurals', message: 'Trizlink is one of {count} products from Zaions, all built by Ahsan Mahmood. The ones he counts as his main work come first.', description: 'Products from Zaions: the first paragraph. {count} is the number of products. Write one sentence per plural form of the language, with | between them' },
            { count: String(count) },
          ))}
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
          <Heading as="h2" id="who">{translate({ id: 'ecosystem.who', message: 'Who builds them', description: 'Products from Zaions: the last heading' })}</Heading>
          <p>
            <Sentence
              text={translate({ id: 'ecosystem.who.body', message: 'One developer started all of these. <page>His page</page> says why Trizlink exists and how these docs are kept true.', description: 'Products from Zaions: the last paragraph. The words in <page> are a link to the page about the developer' })}
              parts={{ page: (words) => <Link to="/about-developer/">{words}</Link> }}
            />
          </p>
        </div>
      </main>
    </Layout>
  );
}
