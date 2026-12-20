import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import styles from '../components/ecosystem.module.css';

const DATES = [
  { day: '2026-06-22', shown: '22 June 2026', what: 'The first pages of these docs were written.' },
  { day: '2026-09-04', shown: '4 September 2026', what: 'Every page was written again for the rebuilt Trizlink, which had gone live four days earlier.' },
  { day: '2026-11-07', shown: '7 November 2026', what: 'The guides for moving from other tools arrived, with prices and the day each was read.' },
  { day: '2026-11-20', shown: '20 November 2026', what: 'The Developers section opened: access keys, webhooks, calendar feeds and AI assistants.' },
] as const;

/** `/about-developer`: who builds Trizlink and how its documentation is checked. */
export default function AboutDeveloper(): ReactNode {
  return (
    <Layout
      title="Who builds Trizlink and its docs"
      description="Ahsan Mahmood builds Trizlink at Zaions. Read why he made it, how these docs are checked against the product, and where to find his other work online."
    >
      <main className="container margin-vert--lg">
        <div className={styles.prose}>
          <Heading as="h1">Ahsan Mahmood builds Trizlink</Heading>
          <p className={styles.lead}>
            Ahsan built Trizlink because short links, a bio page and social posts usually mean three apps and three bills.
            He wanted them in one place, on one plan.
          </p>
          <p>
            <Link className="button button--primary" href="https://aoneahsan.com">Visit Ahsan&apos;s portfolio</Link>{' '}
            <Link className="button button--secondary" href="https://zaions.com">Visit Zaions</Link>
          </p>
          <Heading as="h2" id="docs">How these docs are written</Heading>
          <p>
            Each feature page is written with the code open, so it describes what Trizlink does today. When something is
            built and switched off, the page says so near the top. Social publishing and custom domains are the two you will
            meet first.
          </p>
          <p>
            Found a page that is wrong? Every guide has an edit link at the bottom, and{' '}
            <Link href="https://trizlink.com/contact">the contact page</Link> reaches the same people.
          </p>
          <Heading as="h2" id="dates">How they got here</Heading>
          <ol className={styles.dates}>
            {DATES.map(({ day, shown, what }) => (
              <li key={day}><time dateTime={day}>{shown}</time>{what}</li>
            ))}
          </ol>
          <Heading as="h2" id="elsewhere">Find him elsewhere</Heading>
          <ul>
            <li><Link href="https://aoneahsan.com/projects">His projects</Link></li>
            <li><Link href="https://github.com/aoneahsan">GitHub</Link></li>
            <li><Link href="https://www.linkedin.com/in/aoneahsan">LinkedIn</Link></li>
            <li><Link href="https://trizlink.com/about-developer">Why he built Trizlink, on trizlink.com</Link></li>
          </ul>
        </div>
      </main>
    </Layout>
  );
}
