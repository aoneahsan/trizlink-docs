import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import {
  AppMap, Building, Concepts, FirstTask, Glossary, Moving, PrintedLinks, SetUp, Troubleshooting, YourData,
} from '@site/src/components/HomeGuide';
import { OTHER_PLATFORMS, PRIMARY_PLATFORM } from '@site/src/data/platforms';
import styles from './index.module.css';

type Feature = {
  title: string;
  body: string;
};

/** The one sentence every Trizlink surface uses for what it is. */
const DEFINITION =
  'Trizlink is a link management platform for creators, marketers and small teams, with short links, bio pages and click reports in one workspace.';

/** The day the words on this page last changed. */
const UPDATED = { day: '2026-12-22', shown: '22 December 2026' } as const;

const START: readonly { title: string; to: string; body: string }[] = [
  { title: 'Create your account', to: '/getting-started/create-account', body: 'Sign in with Google. A workspace is made for you, and no card is asked for.' },
  { title: 'Make your first short link', to: '/getting-started/quick-start', body: 'Paste a long address, pick a short name for it, and copy the result. Allow five minutes.' },
  { title: 'Build a bio page', to: '/features/link-in-bio', body: 'Put the links people ask you for on one page and give that address to your profiles.' },
  { title: 'Read the first clicks', to: '/features/analytics', body: 'See the country, device, referrer and browser behind each visit, and what the numbers cannot tell you.' },
];

const GUIDES: readonly { title: string; to: string; body: string }[] = [
  { title: 'Bring your team in', to: '/features/workspaces-and-teams', body: 'Four roles, invitations, and one workspace per client or brand.' },
  { title: 'Tidy a few hundred links', to: '/features/link-organization', body: 'Folders, labels and collections, and a CSV import of up to 5,000 rows.' },
  { title: 'Track a campaign', to: '/features/tracking-and-utm', body: 'Saved UTM templates, pixels and conversions.' },
  { title: 'Use the API or an AI assistant', to: '/developers', body: 'Access keys, signed webhooks, and a connection for Claude, ChatGPT and Cursor.' },
  { title: 'Move from another tool', to: '/compare', body: 'Steps for Bitly, Linktree, Buffer and 34 others, with what has to stay behind.' },
  { title: 'See what changed', to: '/about/changelog', body: 'Every release, newest first.' },
];

const QUESTIONS: readonly { q: string; a: ReactNode }[] = [
  { q: 'Is Trizlink free?', a: 'Yes. The Free plan has 1,000 short links, 30 bio pages, 50,000 tracked clicks a month and 90 days of click history. It does not ask for a card.' },
  { q: 'Do I need a password to sign in?', a: 'No. Trizlink signs you in with Google only, so there is no Trizlink password to lose. You can add an authenticator code on top.' },
  { q: 'Can I change where a short link goes after I share it?', a: 'Yes. Edit the destination and the short address stays the same, so a printed QR code keeps working too.' },
  { q: 'Can I use my own domain?', a: 'Not for live links yet. You can add a domain and prove it is yours. Visits to it are not answered until that part is switched on.' },
  { q: 'Does Trizlink store my visitors’ IP addresses?', a: 'No. A click is saved with its country, device, referrer and browser, and without the address it came from.' },
];

const FEATURES: Feature[] = [
  {
    title: 'Short links',
    body: 'A slug you choose, a QR code, an expiry date, a password, UTM values in the address. The redirect resolves at the edge, and every visit is recorded — the refused ones included.',
  },
  {
    title: 'Bio pages',
    body: 'One page at trizlink.com/your-slug, built from blocks. Reorder them by dragging or with the arrow buttons — a drag-only editor cannot be used by keyboard at all.',
  },
  {
    title: 'Click analytics',
    body: 'One append-only row per visit: country, device, browser, referrer host, and whether it was refused. The database writes the totals from those rows. No caller can set one, including you. Real click counts are best-effort everywhere — bots, prefetching and privacy blockers all distort them.',
  },
  {
    /* 🔴 AMENDED AT PUBLISH, 2026-09-05. The approved slot read "Four error-correction
       levels, and nothing else to set", which was written BEFORE the QR download shipped
       earlier the same day. Left as approved it would have put this landing page at odds
       with its own feature page, which now documents the download — the third instance of
       one pattern this week, and the one TASK-033 exists for. A truth correction, in the
       same class as removing `yet` from the band heading. */
    title: 'QR codes',
    body: 'Every short link has one, drawn from the link rather than stored. Download it as PNG or SVG; four error-correction levels, and nothing else to set — a printed code cannot be changed, which is why suspending a workspace never stops its short links resolving.',
  },
  {
    title: 'Workspaces and teams',
    body: 'Links, bio pages and analytics are scoped to a workspace: 5 on Free, 25 on Pro, 100 on Team. Every plan has roles. Owner, admin, member, viewer. Teams and the workspace audit log need the Team plan.',
  },
  {
    title: 'AI, and your own key',
    body: 'Three suggestion panels, one a read of the numbers already on your screen. Metered at 50 a month on Free. Your own OpenAI or Anthropic key takes the meter off on every plan, Free included, because a request you pay for costs us nothing.',
  },
];

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroTagline}>{DEFINITION}</p>
        <p className={styles.heroLede}>
          These docs say how each part works and where it stops. Posting to social networks is built and switched off, so
          the parts you can use today come first.
        </p>
        <div className={styles.buttons}>
          {/* 🔴 `Read the docs` takes the primary position — it is the content map's CTA. The old
              secondary button asked "What is Trizlink?", which the fingerprint's ban on the
              rhetorical opener rules out and which a reader on the docs site has already answered
              by arriving. The old primary promised "5 min" while quick-start.md says "about five
              minutes"; rather than pick a number, the button names the page. */}
          <Link className="button button--primary button--lg" to="/intro">
            Read the docs
          </Link>
          <Link className="button button--secondary button--lg" to="/getting-started/quick-start">
            Quick start
          </Link>
          <Link className="button button--outline button--lg" href={PRIMARY_PLATFORM.href}>
            Open Trizlink
          </Link>
        </div>
        <p className={styles.also}>
          <span>Also on</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <Link key={platform.id} href={platform.href}>{platform.name}</Link>
          ))}
          <Link to="/apps">All apps →</Link>
        </p>
      </div>
    </header>
  );
}

function StartHere(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" id="start-here" className={styles.sectionTitle}>Start here</Heading>
        <ol className={styles.steps}>
          {START.map((step) => (
            <li key={step.to}>
              <Link to={step.to}><strong>{step.title}</strong></Link>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Guides(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" id="guides" className={styles.sectionTitle}>Guides</Heading>
        <ul className={styles.guides}>
          {GUIDES.map((guide) => (
            <li key={guide.to}><Link to={guide.to}>{guide.title}</Link><span>{guide.body}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Plans(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" id="plans" className={styles.sectionTitle}>What it costs</Heading>
        <p className={styles.limitBody}>
          Free costs nothing and has no end date. Pro is $9.99 a month. Team is $8.99 a seat a month, from three seats, and
          adds teams and the workspace audit log. Paying for a year costs ten months. The full table, with every limit, is on{' '}
          <Link href="https://trizlink.com/#pricing">the Trizlink pricing section</Link>.
        </p>
      </div>
    </section>
  );
}

function Questions(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" id="questions" className={styles.sectionTitle}>Questions people ask first</Heading>
        <div className={styles.questions}>
          {QUESTIONS.map(({ q, a }) => (
            <div key={q}><h3>{q}</h3><p>{a}</p></div>
          ))}
        </div>
        <p>More answers are in <Link to="/guides/faq">the FAQ</Link>.</p>
      </div>
    </section>
  );
}

function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.featuresWrap}>
      <div className="container">
        <Heading as="h2" id="parts" className={styles.sectionTitle}>What each part does</Heading>
        <div className="row">
          {FEATURES.map((f) => (
            <div key={f.title} className="col col--4" style={{ marginBottom: '1.5rem' }}>
              <div className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureBody}>{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Slot 8 — the limit band.
 *
 * 🔴 THE HEADING IS "What is not switched on", NOT "…yet". `D-CUSTOM-DOMAINS-DEFERRED`
 * made `yet` false for one of these three: serving from a custom domain is a declined
 * spend decision, not a queue position, and `yet` told a reader all three were coming.
 * The per-item wording carries the timeline where a timeline exists, which is more
 * honest than a heading flattening three different states into one word.
 */
function LimitBand(): ReactNode {
  return (
    <section className={styles.limitBand}>
      <div className="container">
        <h2 className={styles.limitTitle}>What is not switched on</h2>
        <p className={styles.limitBody}>
          Three things are further along in the code than in your hands. There is no browser
          extension. It is deferred until web and Android are finished, and it is not cancelled.
          Social publishing is built and switched off, because a wrong post under somebody&apos;s
          name cannot be taken back. And custom domains verify but do not serve — you can add a
          host and prove you own it today; requests arriving there go nowhere.
        </p>
      </div>
    </section>
  );
}

function AuthorStrip(): ReactNode {
  return (
    <section className={styles.authorStrip}>
      <div className="container">
        <p>
          Built and maintained by the Trizlink team —{' '}
          <Link href="https://trizlink.com/contact">Contact</Link> ·{' '}
          <Link href="mailto:support@trizlink.com">support@trizlink.com</Link>
        </p>
        <p>This page was last updated on <time dateTime={UPDATED.day}>{UPDATED.shown}</time>.</p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      /* 🔴 NO `siteConfig.title` HERE. Docusaurus's `useTitleFormatter` already appends
         ` | ${siteTitle}`, so including it produced `Trizlink Docs — … | Trizlink Docs` —
         the brand twice, 76 chars, pushing the unique words past the ~60-char truncation.
         Measured live 2026-09-05. Verify in `build/`, never here. */
      title="Short links, bio pages and click reports"
      description="How Trizlink works, from the code: short links, bio pages, QR codes, click analytics that store no visitor IP address, and what is not switched on."
    >
      <HomepageHeader />
      <main>
        <StartHere />
        <SetUp />
        <FirstTask />
        <HomepageFeatures />
        <Concepts />
        <Guides />
        <AppMap />
        <Building />
        <Moving />
        <LimitBand />
        <PrintedLinks />
        <Plans />
        <YourData />
        <Troubleshooting />
        <Questions />
        <Glossary />
        <AuthorStrip />
      </main>
    </Layout>
  );
}
