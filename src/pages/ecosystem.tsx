import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import ProductCard from '../components/ProductCard';
import styles from '../components/ecosystem.module.css';
import { GROUPS, PRODUCTS } from '../data/ecosystem';

/** `/ecosystem`: every other product from the team that makes Trizlink. */
export default function Ecosystem(): ReactNode {
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'More from Zaions',
    itemListElement: PRODUCTS.map((product, i) => ({ '@type': 'ListItem', position: i + 1, name: product.name, url: product.url })),
  };
  return (
    <Layout
      title="More from Zaions: our other products"
      description="Trizlink's team at Zaions also makes a family app, lab software, a resume builder, a video extension, cleanup tools and more. Each has its own site here."
    >
      <Head><script type="application/ld+json">{JSON.stringify(list)}</script></Head>
      <main className={`container margin-vert--lg ${styles.page}`}>
        <Heading as="h1">More from Zaions</Heading>
        <p className={styles.lead}>
          Trizlink is one of {PRODUCTS.length + 1} products from Zaions, all built by Ahsan Mahmood. Here are the others,
          sorted by where you would use them. Each link opens that product&apos;s own site.
        </p>
        {GROUPS.map((group) => (
          <section key={group.id} aria-labelledby={group.id}>
            <Heading as="h2" id={group.id}>{group.label}</Heading>
            <div className={styles.grid}>
              {PRODUCTS.filter((product) => product.group === group.id).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))}
        <Heading as="h2" id="who">Who builds them</Heading>
        <p className={styles.prose}>
          One developer started all of these. <Link to="/about-developer">His page</Link> says why Trizlink exists and how
          these docs are kept true.
        </p>
      </main>
    </Layout>
  );
}
