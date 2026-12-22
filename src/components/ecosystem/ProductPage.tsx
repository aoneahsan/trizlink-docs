import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import DocPaginator from '@theme/DocPaginator';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import {
  factSentence,
  platformLabel,
  PRODUCTS,
  productHost,
  productPlatforms,
  visitLabel,
  type EcosystemProduct,
} from '../../data/ecosystem';
import { personRef } from '../../data/owner';
import type { ProductPageData } from '../../plugins/ecosystem-pages';
import ExternalLink from './ExternalLink';
import styles from './ecosystem.module.css';

/** "22 December 2026": the same on the build machine and in every reader's browser. */
const DAY = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/**
 * One product as structured data: software made by the developer, or, for his portfolio, a page about him. A person
 * is never a SoftwareApplication.
 */
function structuredData(product: EcosystemProduct, page: ProductPageData, url: string, listUrl: string): object[] {
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Products from Zaions', item: listUrl },
      { '@type': 'ListItem', position: 2, name: product.name, item: url },
    ],
  };
  const about = product.kind === 'developer'
    ? { '@context': 'https://schema.org', '@type': 'WebPage', name: page.title, url, about: personRef }
    : { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: product.name, url: product.url, description: page.description, creator: personRef };
  return [crumbs, about];
}

/**
 * The products before and after this one, in the order `/ecosystem` lists them, the last leading back to the first: the
 * row every guide ends with. It also gives each product's page two more pages that link to it.
 */
function neighbours(product: EcosystemProduct): Record<'previous' | 'next', { title: string; permalink: string }> {
  const at = PRODUCTS.indexOf(product);
  const link = ({ id, name }: EcosystemProduct): { title: string; permalink: string } => ({ title: name, permalink: `/ecosystem/${id}/` });
  return { previous: link(PRODUCTS.at(at - 1) ?? product), next: link(PRODUCTS[(at + 1) % PRODUCTS.length] ?? product) };
}

/**
 * `/ecosystem/<product>/`: the docs' own page about one product from Zaions (`plugins/ecosystem-pages.ts`): the angle
 * these docs write from, the facts the roster checked on that product's own pages, in its words, and where to get it.
 */
export default function ProductPage({ page }: { readonly page: ProductPageData }): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const product = PRODUCTS.find((candidate) => candidate.id === page.id);
  if (product === undefined) throw new Error(`ecosystem: ${page.id} has a page but no roster row`);
  const person = product.kind === 'developer';
  const listUrl = `${siteConfig.url}/ecosystem/`;
  const url = `${siteConfig.url}/ecosystem/${product.id}/`;

  return (
    <Layout title={page.title} description={page.description}>
      <Head>
        {structuredData(product, page, url, listUrl).map((node) => (
          <script key={String((node as { '@type': string })['@type'])} type="application/ld+json">{JSON.stringify(node)}</script>
        ))}
      </Head>
      <main className={`container margin-vert--lg ${styles.page}`}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.crumbs}>
            <li><Link to="/ecosystem/">Products from Zaions</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <div className={styles.name}>
          <span className={styles.mark}>
            <img src={`/img/ecosystem/${product.id}.svg`} alt="" width={40} height={40} decoding="async" />
          </span>
          <p className={styles.cardHost}>{productHost(product)}</p>
        </div>
        <Heading as="h1" className={styles.title}>{page.title}</Heading>
        <p className={styles.lead}>{page.intro}</p>
        <div className={styles.actions}>
          <ExternalLink href={product.url} className="button button--primary button--lg">{visitLabel(product)}</ExternalLink>
          <Link to="/ecosystem/" className="button button--outline button--primary button--lg">All products from Zaions</Link>
        </div>

        <div className={styles.prose}>
          {page.sections.map((section, index) => (
            <section key={section.heading} aria-labelledby={`q${index + 1}`}>
              <Heading as="h2" id={`q${index + 1}`}>{section.heading}</Heading>
              <p>{section.body}</p>
            </section>
          ))}
          <Heading as="h2" id="facts">What {product.name}&apos;s own pages say</Heading>
          <ol className={styles.facts}>
            {page.facts.map((fact) => <li key={fact.id}>{factSentence(fact.text)}</li>)}
          </ol>
          <p className={styles.checked}>Checked on {DAY.format(new Date(`${page.checked}T12:00:00Z`))}.</p>
          <Heading as="h2" id="platforms">{person ? 'Where to find him' : 'Where to get it'}</Heading>
          <ul className={styles.platformLinks}>
            {productPlatforms(product).map(([key, href]) => (
              <li key={key}>
                <ExternalLink href={href} className={`button button--outline button--primary ${styles.tap}`}>{platformLabel(key)}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <DocPaginator className="margin-top--xl" {...neighbours(product)} />
      </main>
    </Layout>
  );
}
