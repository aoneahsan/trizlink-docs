import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import siteWords from '@words/site.json';

import Sentence from '../components/Sentence';
import ExternalLink from '../components/ecosystem/ExternalLink';
import styles from '../components/ecosystem/ecosystem.module.css';
import { OWNER, personIn } from '../data/owner';
import { dayIn } from '../lib/languages';

const TITLE = translate({ id: 'about.title', message: 'Who builds Trizlink and its docs', description: 'About the developer: the title in the browser’s tab and in search results' });
const DESCRIPTION = translate({
  id: 'about.description',
  message: 'Ahsan Mahmood builds Trizlink at Zaions. Read why he made it, how these docs are checked against the product, and where to find his other work online.',
  description: 'About the developer: the text under the title in search results',
});

const DATES: readonly { readonly day: string; readonly what: string }[] = [
  { day: '2026-06-22', what: translate({ id: 'about.dates.first', message: 'The first pages of these docs were written.', description: 'About the developer, How they got here: what happened on a day' }) },
  { day: '2026-09-04', what: translate({ id: 'about.dates.rewritten', message: 'Every page was written again for the rebuilt Trizlink.', description: 'About the developer, How they got here: what happened on a day' }) },
  { day: '2026-11-07', what: translate({ id: 'about.dates.moving', message: 'The guides for moving from other tools arrived, with prices and the day each was read.', description: 'About the developer, How they got here: what happened on a day' }) },
  { day: '2026-11-20', what: translate({ id: 'about.dates.developers', message: 'The Developers section opened: access keys, webhooks, calendar feeds and AI assistants.', description: 'About the developer, How they got here: what happened on a day' }) },
  { day: '2026-12-23', what: translate({ id: 'about.dates.read', message: 'Every page was read against the app again, and nine new ones were added.', description: 'About the developer, How they got here: what happened on a day' }) },
];

const ELSEWHERE: readonly { readonly href: string; readonly label: string }[] = [
  { href: OWNER.projects, label: translate({ id: 'about.elsewhere.projects', message: 'His projects', description: 'About the developer, Find him elsewhere: a link to his list of projects' }) },
  { href: OWNER.zaions, label: 'Zaions' },
  { href: OWNER.github, label: 'GitHub' },
  { href: OWNER.linkedin, label: 'LinkedIn' },
  { href: 'https://trizlink.com/about-developer', label: translate({ id: 'about.elsewhere.why', message: 'Why he built Trizlink, on trizlink.com', description: 'About the developer, Find him elsewhere: a link to the page about him on trizlink.com' }) },
];

/**
 * `/about-developer`: who builds Trizlink and how its documentation is checked. The page is about him, so its
 * structured data is an AboutPage whose main entity is the Person from his own profile record (`src/data/owner.ts`).
 */
export default function AboutDeveloper(): ReactNode {
  const { siteConfig, i18n: { currentLocale } } = useDocusaurusContext();
  const home = useBaseUrl('/', { absolute: true });
  const url = `${home}about-developer/`;
  const page = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${url}#page`,
    name: TITLE,
    description: DESCRIPTION,
    url,
    mainEntity: personIn(siteWords.jobTitle),
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: siteConfig.title, item: home },
      { '@type': 'ListItem', position: 2, name: translate({ id: 'about.link', message: 'About the developer', description: 'The link to the page about the developer of Trizlink' }), item: url },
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
          <Heading as="h1">{translate({ id: 'about.heading', message: 'Ahsan Mahmood builds Trizlink', description: 'About the developer: the page’s heading' })}</Heading>
          <p className={styles.lead}>
            {translate({ id: 'about.lede', message: 'Ahsan built Trizlink because short links, a bio page and social posts usually mean three apps and three bills. He wanted them in one place, on one plan.', description: 'About the developer: the first paragraph' })}
          </p>
          <p className={styles.actions}>
            <ExternalLink className="button button--primary button--lg" href={OWNER.url}>{translate({ id: 'about.portfolio', message: 'Visit Ahsan’s portfolio', description: 'About the developer: the first button, to his own site' })}</ExternalLink>
            <ExternalLink className="button button--outline button--primary button--lg" href={OWNER.zaions}>{translate({ id: 'about.zaions', message: 'Visit Zaions', description: 'About the developer: the second button, to his company’s site' })}</ExternalLink>
          </p>
          <Heading as="h2" id="vision">{translate({ id: 'about.vision', message: 'What he wanted', description: 'About the developer: a heading' })}</Heading>
          <p>
            {translate({ id: 'about.vision.wanted', message: 'One app where a long address gets shortened, a link-in-bio page gets built, and posts get planned, with the team and its clients working in the same workspace.', description: 'About the developer, What he wanted: first paragraph' })}
          </p>
          <p>
            {translate({ id: 'about.vision.today', message: 'Two of those three are finished. Social drafts, previews and the calendar work, and sending a post out is built and switched off. There is no desktop app or iPhone app.', description: 'About the developer, What he wanted: second paragraph' })}
          </p>
          <Heading as="h2" id="docs">{translate({ id: 'about.docs', message: 'How these docs are written', description: 'About the developer: a heading' })}</Heading>
          <p>
            {translate({ id: 'about.docs.code', message: 'Each feature page is written with the code open, so it describes what Trizlink does today. When something is built and switched off, the page says so near the top. Social publishing and custom domains are the two you will meet first.', description: 'About the developer, How these docs are written: first paragraph' })}
          </p>
          <p>
            <Sentence
              text={translate({ id: 'about.docs.wrong', message: 'Found a page that is wrong? Every guide has an edit link at the bottom, and <contact>the contact page</contact> reaches the same people.', description: 'About the developer, How these docs are written: second paragraph. The words in <contact> are a link' })}
              parts={{ contact: (words) => <ExternalLink href="https://trizlink.com/contact">{words}</ExternalLink> }}
            />
          </p>
          <Heading as="h2" id="dates">{translate({ id: 'about.dates', message: 'How they got here', description: 'About the developer: a heading, over the days that mattered for these docs' })}</Heading>
          <ol className={styles.dates}>
            {DATES.map(({ day, what }) => (
              <li key={day}><time dateTime={day}>{dayIn(currentLocale, day)}</time>{what}</li>
            ))}
          </ol>
          <Heading as="h2" id="elsewhere">{translate({ id: 'about.elsewhere', message: 'Find him elsewhere', description: 'About the developer: the last heading' })}</Heading>
          <p>{translate({ id: 'about.names', message: 'He goes by aoneahsan, sometimes written a1ahsan.', description: 'About the developer: the names he uses online' })}</p>
          <ul>
            <li><Link to="/ecosystem/">{translate({ id: 'about.elsewhere.products', message: 'Every product from Zaions', description: 'About the developer, Find him elsewhere: a link to the list of products' })}</Link></li>
            {ELSEWHERE.map(({ href, label }) => (
              <li key={href}><ExternalLink href={href}>{label}</ExternalLink></li>
            ))}
          </ul>
        </div>
      </main>
    </Layout>
  );
}
