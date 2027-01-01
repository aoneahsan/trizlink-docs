import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import words from '@words/platforms.json';
import ExternalLink from '@site/src/components/ecosystem/ExternalLink';
import {CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import styles from './apps.module.css';

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`, in the words of `src/data/words/platforms.json`. */
export default function Apps(): ReactNode {
  const {page, platforms} = words;
  return (
    <Layout title={page.headTitle} description={page.description}>
      <main className="container margin-vert--xl">
        <Heading as="h1">{page.title}</Heading>
        <p className={styles.lead}>{page.lead}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            const {name, title, text, cta} = platforms[platform.id];
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{name}</span>
                <Heading as="h2" className={styles.title}>{title}</Heading>
                <p>{text}</p>
                {current
                  ? <span className={styles.here}>{page.here}</span>
                  : <ExternalLink className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={platform.href}>{cta}</ExternalLink>}
              </article>
            );
          })}
        </div>
        <p className="margin-top--lg"><Link to="/getting-started/install-trizlink">{page.install}</Link></p>
      </main>
    </Layout>
  );
}
