import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

import ExternalLink from '../components/ecosystem/ExternalLink';
import styles from '../components/ecosystem/ecosystem.module.css';
import { OWNER, personLd } from '../data/owner';

const TITLE = 'Who builds Trizlink and its docs';
const DESCRIPTION =
  'Ahsan Mahmood builds Trizlink at Zaions. Read why he made it, how these docs are checked against the product, and where to find his other work online.';

const DATES = [
  { day: '2026-06-22', shown: '22 June 2026', what: 'The first pages of these docs were written.' },
  { day: '2026-09-04', shown: '4 September 2026', what: 'Every page was written again for the rebuilt Trizlink.' },
  { day: '2026-11-07', shown: '7 November 2026', what: 'The guides for moving from other tools arrived, with prices and the day each was read.' },
  { day: '2026-11-20', shown: '20 November 2026', what: 'The Developers section opened: access keys, webhooks, calendar feeds and AI assistants.' },
  { day: '2026-12-23', shown: '23 December 2026', what: 'Every page was read against the app again, and nine new ones were added.' },
] as const;

const ELSEWHERE = [
  { href: OWNER.projects, label: 'His projects' },
  { href: OWNER.zaions, label: 'Zaions' },
  { href: OWNER.github, label: 'GitHub' },
  { href: OWNER.linkedin, label: 'LinkedIn' },
  { href: 'https://trizlink.com/about-developer', label: 'Why he built Trizlink, on trizlink.com' },
] as const;

/**
 * `/about-developer`: who builds Trizlink and how its documentation is checked. The page is about him, so its
 * structured data is an AboutPage whose main entity is the Person from his own profile record (`src/data/owner.ts`).
 */
export default function AboutDeveloper(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const url = `${siteConfig.url}/about-developer/`;
  const page = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${url}#page`,
    name: TITLE,
    description: DESCRIPTION,
    url,
    mainEntity: personLd,
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trizlink Docs', item: `${siteConfig.url}/` },
      { '@type': 'ListItem', position: 2, name: 'About the developer', item: url },
    ],
  };
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(page)}</script>
        <script type="application/ld+json">{JSON.stringify(crumbs)}</script>
      </Head>
      <main className="container margin-vert--lg">
        <div className={styles.prose}>
          <Heading as="h1">Ahsan Mahmood builds Trizlink</Heading>
          <p className={styles.lead}>
            Ahsan built Trizlink because short links, a bio page and social posts usually mean three apps and three bills.
            He wanted them in one place, on one plan.
          </p>
          <p className={styles.actions}>
            <ExternalLink className="button button--primary button--lg" href={OWNER.url}>Visit Ahsan&apos;s portfolio</ExternalLink>
            <ExternalLink className="button button--outline button--primary button--lg" href={OWNER.zaions}>Visit Zaions</ExternalLink>
          </p>
          <Heading as="h2" id="vision">What he wanted</Heading>
          <p>
            One app where a long address gets shortened, a link-in-bio page gets built, and posts get planned, with the team
            and its clients working in the same workspace.
          </p>
          <p>
            Two of those three are finished. Social drafts, previews and the calendar work, and sending a post out is built
            and switched off. There is no desktop app or iPhone app.
          </p>
          <Heading as="h2" id="docs">How these docs are written</Heading>
          <p>
            Each feature page is written with the code open, so it describes what Trizlink does today. When something is
            built and switched off, the page says so near the top. Social publishing and custom domains are the two you will
            meet first.
          </p>
          <p>
            Found a page that is wrong? Every guide has an edit link at the bottom, and{' '}
            <ExternalLink href="https://trizlink.com/contact">the contact page</ExternalLink> reaches the same people.
          </p>
          <Heading as="h2" id="dates">How they got here</Heading>
          <ol className={styles.dates}>
            {DATES.map(({ day, shown, what }) => (
              <li key={day}><time dateTime={day}>{shown}</time>{what}</li>
            ))}
          </ol>
          <Heading as="h2" id="elsewhere">Find him elsewhere</Heading>
          <p>He goes by aoneahsan, sometimes written a1ahsan.</p>
          <ul>
            <li><Link to="/ecosystem/">Every product from Zaions</Link></li>
            {ELSEWHERE.map(({ href, label }) => (
              <li key={href}><ExternalLink href={href}>{label}</ExternalLink></li>
            ))}
          </ul>
        </div>
      </main>
    </Layout>
  );
}
