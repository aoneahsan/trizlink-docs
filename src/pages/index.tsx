import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import platformWords from '@words/platforms.json';
import siteWords from '@words/site.json';

import ExternalLink from '@site/src/components/ecosystem/ExternalLink';
import {
  AppMap, Building, Concepts, FirstTask, Glossary, Moving, PrintedLinks, SetUp, Troubleshooting, YourData,
} from '@site/src/components/HomeGuide';
import Sentence from '@site/src/components/Sentence';
import { OTHER_PLATFORMS, PRIMARY_PLATFORM } from '@site/src/data/platforms';
import { dayIn } from '@site/src/lib/languages';
import styles from './index.module.css';

/** The one sentence every Trizlink surface uses for what it is. */
const DEFINITION = translate({
  id: 'home.definition',
  message: 'Trizlink is a link management platform for creators, marketers and small teams, with short links, bio pages and click reports in one workspace.',
  description: 'The one sentence every Trizlink surface uses for what it is',
});

/** The day the words on this page last changed. */
const UPDATED = '2027-01-01';

interface Step { readonly to: string; readonly title: string; readonly body: string }

const START: readonly Step[] = [
  {
    to: '/getting-started/create-account',
    title: translate({ id: 'home.start.account', message: 'Create your account', description: 'Home, Start here: step 1, a link' }),
    body: translate({ id: 'home.start.account.body', message: 'Sign in with Google. A workspace is made for you, and no card is asked for.', description: 'Home, Start here: step 1' }),
  },
  {
    to: '/getting-started/quick-start',
    title: translate({ id: 'home.start.link', message: 'Make your first short link', description: 'Home, Start here: step 2, a link' }),
    body: translate({ id: 'home.start.link.body', message: 'Paste a long address, pick a short name for it, and copy the result. Allow five minutes.', description: 'Home, Start here: step 2' }),
  },
  {
    to: '/features/link-in-bio',
    title: translate({ id: 'home.start.bio', message: 'Build a bio page', description: 'Home, Start here: step 3, a link' }),
    body: translate({ id: 'home.start.bio.body', message: 'Put the links people ask you for on one page and give that address to your profiles.', description: 'Home, Start here: step 3' }),
  },
  {
    to: '/features/analytics',
    title: translate({ id: 'home.start.clicks', message: 'Read the first clicks', description: 'Home, Start here: step 4, a link' }),
    body: translate({ id: 'home.start.clicks.body', message: 'See the country, device, referrer and browser behind each visit, and what the numbers cannot tell you.', description: 'Home, Start here: step 4' }),
  },
];

const GUIDES: readonly Step[] = [
  {
    to: '/features/workspaces-and-teams',
    title: translate({ id: 'home.guides.team', message: 'Bring your team in', description: 'Home, Guides: a link' }),
    body: translate({ id: 'home.guides.team.body', message: 'Four roles, invitations, and one workspace per client or brand.', description: 'Home, Guides: what "Bring your team in" covers' }),
  },
  {
    to: '/features/link-organization',
    title: translate({ id: 'home.guides.tidy', message: 'Tidy a few hundred links', description: 'Home, Guides: a link' }),
    body: translate({ id: 'home.guides.tidy.body', message: 'Folders, labels, and a CSV import of up to 5,000 rows.', description: 'Home, Guides: what "Tidy a few hundred links" covers' }),
  },
  {
    to: '/features/tracking-and-utm',
    title: translate({ id: 'home.guides.campaign', message: 'Track a campaign', description: 'Home, Guides: a link' }),
    body: translate({ id: 'home.guides.campaign.body', message: 'Saved UTM templates, pixels and conversions.', description: 'Home, Guides: what "Track a campaign" covers' }),
  },
  {
    to: '/developers',
    title: translate({ id: 'home.guides.api', message: 'Use the API or an AI assistant', description: 'Home, Guides: a link' }),
    body: translate({ id: 'home.guides.api.body', message: 'Access keys, signed webhooks, and a connection for Claude, ChatGPT and Cursor.', description: 'Home, Guides: what "Use the API or an AI assistant" covers' }),
  },
  {
    to: '/compare',
    title: translate({ id: 'home.guides.move', message: 'Move from another tool', description: 'Home, Guides: a link' }),
    body: translate({ id: 'home.guides.move.body', message: 'Steps for Bitly, Linktree, Buffer and 34 others, with what has to stay behind.', description: 'Home, Guides: what "Move from another tool" covers' }),
  },
  {
    to: '/about/changelog',
    title: translate({ id: 'home.guides.changes', message: 'See what changed', description: 'Home, Guides: a link' }),
    body: translate({ id: 'home.guides.changes.body', message: 'Every release, newest first.', description: 'Home, Guides: what "See what changed" covers' }),
  },
];

/* `id` is the heading's address (`/#is-trizlink-free`), the same one in every language. */
const QUESTIONS: readonly { readonly id: string; readonly question: string; readonly answer: string }[] = [
  {
    id: 'is-trizlink-free',
    question: translate({ id: 'home.questions.free', message: 'Is Trizlink free?', description: 'Home: a question people ask first' }),
    answer: translate({ id: 'home.questions.free.answer', message: 'Yes. The Free plan has 1,000 short links, 30 bio pages, 50,000 tracked clicks a month and 90 days of click history. It does not ask for a card.', description: 'Home: its answer' }),
  },
  {
    id: 'do-i-need-a-password-to-sign-in',
    question: translate({ id: 'home.questions.password', message: 'Do I need a password to sign in?', description: 'Home: a question people ask first' }),
    answer: translate({ id: 'home.questions.password.answer', message: 'No. Trizlink signs you in with Google only, so there is no Trizlink password to lose. You can add an authenticator code on top.', description: 'Home: its answer' }),
  },
  {
    id: 'can-i-change-where-a-short-link-goes-after-i-share-it',
    question: translate({ id: 'home.questions.change', message: 'Can I change where a short link goes after I share it?', description: 'Home: a question people ask first' }),
    answer: translate({ id: 'home.questions.change.answer', message: 'Yes. Edit the destination and the short address stays the same, so a printed QR code keeps working too.', description: 'Home: its answer' }),
  },
  {
    id: 'can-i-use-my-own-domain',
    question: translate({ id: 'home.questions.domain', message: 'Can I use my own domain?', description: 'Home: a question people ask first' }),
    answer: translate({ id: 'home.questions.domain.answer', message: 'Not for live links yet. You can add a domain and prove it is yours. Visits to it are not answered until that part is switched on.', description: 'Home: its answer' }),
  },
  {
    id: 'does-trizlink-store-my-visitors-ip-addresses',
    question: translate({ id: 'home.questions.ip', message: 'Does Trizlink store my visitors’ IP addresses?', description: 'Home: a question people ask first' }),
    answer: translate({ id: 'home.questions.ip.answer', message: 'No. A click is saved with its country, device, referrer and browser, and without the address it came from.', description: 'Home: its answer' }),
  },
];

const FEATURES: readonly { readonly id: string; readonly title: string; readonly body: string }[] = [
  {
    id: 'short-links',
    title: translate({ id: 'home.parts.links', message: 'Short links', description: 'Home, What each part does: a card’s title' }),
    body: translate({ id: 'home.parts.links.body', message: 'A slug you choose, a QR code, an expiry date, a password, UTM values in the address. The redirect resolves at the edge, and every visit is recorded — the refused ones included.', description: 'Home, What each part does: the card "Short links"' }),
  },
  {
    id: 'bio-pages',
    title: translate({ id: 'home.parts.bio', message: 'Bio pages', description: 'Home, What each part does: a card’s title' }),
    body: translate({ id: 'home.parts.bio.body', message: 'One page at trizlink.com/your-slug, built from blocks. Reorder them by dragging or with the arrow buttons — a drag-only editor cannot be used by keyboard at all.', description: 'Home, What each part does: the card "Bio pages"; your-slug stands for the name a person picks' }),
  },
  {
    id: 'click-analytics',
    title: translate({ id: 'home.parts.analytics', message: 'Click analytics', description: 'Home, What each part does: a card’s title' }),
    body: translate({ id: 'home.parts.analytics.body', message: 'One append-only row per visit: country, device, browser, referrer host, and whether it was refused. The database writes the totals from those rows. No caller can set one, including you. Real click counts are best-effort everywhere — bots, prefetching and privacy blockers all distort them.', description: 'Home, What each part does: the card "Click analytics"' }),
  },
  {
    /* The approved line was written before the download (2026-09-05) and the scan switch existed; it names both now. */
    id: 'qr-codes',
    title: translate({ id: 'home.parts.qr', message: 'QR codes', description: 'Home, What each part does: a card’s title' }),
    body: translate({ id: 'home.parts.qr.body', message: 'Every short link has one, drawn from the link rather than stored. Download it as PNG or SVG, with one of four error-correction levels, and decide whether scans count separately. A printed code cannot be changed, which is why suspending a workspace never stops its short links resolving.', description: 'Home, What each part does: the card "QR codes"' }),
  },
  {
    id: 'workspaces-and-teams',
    title: translate({ id: 'home.parts.workspaces', message: 'Workspaces and teams', description: 'Home, What each part does: a card’s title' }),
    body: translate({ id: 'home.parts.workspaces.body', message: 'Links, bio pages and analytics are scoped to a workspace: 5 on Free, 25 on Pro, 100 on Team. Every plan has roles. Owner, admin, member, viewer. Teams and the workspace audit log need the Team plan.', description: 'Home, What each part does: the card "Workspaces and teams"' }),
  },
  {
    id: 'ai-and-your-own-key',
    title: translate({ id: 'home.parts.ai', message: 'AI, and your own key', description: 'Home, What each part does: a card’s title' }),
    body: translate({ id: 'home.parts.ai.body', message: 'Three suggestion panels, one a read of the numbers already on your screen. Metered at 50 a month on Free. Your own OpenAI or Anthropic key takes the meter off on every plan, Free included, because a request you pay for costs us nothing.', description: 'Home, What each part does: the card "AI, and your own key"' }),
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
          {translate({ id: 'home.hero.lede', message: 'These docs say how each part works and where it stops. Posting to social networks is built and switched off, so the parts you can use today come first.', description: 'Home: the paragraph under the first sentence' })}
        </p>
        <div className={styles.buttons}>
          {/* 🔴 `Read the docs` takes the primary position — it is the content map's CTA. The old
              secondary button asked "What is Trizlink?", which the fingerprint's ban on the
              rhetorical opener rules out and which a reader on the docs site has already answered
              by arriving. The old primary promised "5 min" while quick-start.md says "about five
              minutes"; rather than pick a number, the button names the page. */}
          <Link className="button button--primary button--lg" to="/intro">
            {translate({ id: 'home.hero.read', message: 'Read the docs', description: 'Home: the first button' })}
          </Link>
          <Link className="button button--secondary button--lg" to="/getting-started/quick-start">
            {translate({ id: 'home.hero.quickStart', message: 'Quick start', description: 'Home: the second button, to the page of that name' })}
          </Link>
          <ExternalLink className="button button--outline button--lg" href={PRIMARY_PLATFORM.href}>
            {translate({ id: 'home.hero.open', message: 'Open Trizlink', description: 'Home: the third button, to trizlink.com' })}
          </ExternalLink>
        </div>
        <p className={styles.also}>
          <span>{translate({ id: 'home.hero.alsoOn', message: 'Also on', description: 'Home: the label before the names of the stores Trizlink is in' })}</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <ExternalLink key={platform.id} href={platform.href}>{platformWords.platforms[platform.id].name}</ExternalLink>
          ))}
          <Link to="/apps">{translate({ id: 'home.hero.allApps', message: 'All apps →', description: 'Home: the link to every app. The arrow points the way the language is read' })}</Link>
        </p>
      </div>
    </header>
  );
}

function StartHere(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" id="start-here" className={styles.sectionTitle}>{translate({ id: 'home.start', message: 'Start here', description: 'Home: a section’s heading' })}</Heading>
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
        <Heading as="h2" id="guides" className={styles.sectionTitle}>{translate({ id: 'home.guides', message: 'Guides', description: 'Home: a section’s heading' })}</Heading>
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
        <Heading as="h2" id="plans" className={styles.sectionTitle}>{translate({ id: 'home.plans', message: 'What it costs', description: 'Home: a section’s heading' })}</Heading>
        <p className={styles.limitBody}>
          <Sentence
            text={translate({ id: 'home.plans.body', message: 'Free costs nothing and has no end date. Pro is $9.99 a month. Team is $8.99 a seat a month, from three seats, and adds teams and the workspace audit log. Paying for a year costs ten months. The full table, with every limit, is on <pricing>the Trizlink pricing section</pricing>.', description: 'Home: what each plan costs. The words in <pricing> are a link' })}
            parts={{ pricing: (words) => <ExternalLink href="https://trizlink.com/#pricing">{words}</ExternalLink> }}
          />
        </p>
      </div>
    </section>
  );
}

function Questions(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" id="questions" className={styles.sectionTitle}>{translate({ id: 'home.questions', message: 'Questions people ask first', description: 'Home: a section’s heading' })}</Heading>
        <div className={styles.questions}>
          {QUESTIONS.map(({ id, question, answer }) => (
            <div key={id}><h3 id={id}>{question}</h3><p>{answer}</p></div>
          ))}
        </div>
        <p>
          <Sentence
            text={translate({ id: 'home.questions.more', message: 'More answers are in <faq>the FAQ</faq>.', description: 'Home: the line under the questions. The words in <faq> are a link' })}
            parts={{ faq: (words) => <Link to="/guides/faq">{words}</Link> }}
          />
        </p>
      </div>
    </section>
  );
}

function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.featuresWrap}>
      <div className="container">
        <Heading as="h2" id="parts" className={styles.sectionTitle}>{translate({ id: 'home.parts', message: 'What each part does', description: 'Home: a section’s heading' })}</Heading>
        <div className="row">
          {FEATURES.map((f) => (
            <div key={f.id} className="col col--4" style={{ marginBottom: '1.5rem' }}>
              <div className={styles.featureCard}>
                <h3 id={f.id} className={styles.featureTitle}>{f.title}</h3>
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
        <h2 id="what-is-not-switched-on" className={styles.limitTitle}>{translate({ id: 'home.limits', message: 'What is not switched on', description: 'Home: a section’s heading. Not "yet": one of the three has no date' })}</h2>
        <p className={styles.limitBody}>
          {translate({ id: 'home.limits.body', message: 'Three things are further along in the code than in your hands. There is no browser extension. It is deferred until web and Android are finished, and it is not cancelled. Social publishing is built and switched off, because a wrong post under somebody’s name cannot be taken back. And custom domains verify but do not serve — you can add a host and prove you own it today; requests arriving there go nowhere.', description: 'Home: what is built and not on' })}
        </p>
      </div>
    </section>
  );
}

function AuthorStrip(): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return (
    <section className={styles.authorStrip}>
      <div className="container">
        <p>
          <Sentence
            text={translate({ id: 'home.team', message: 'Built and maintained by the Trizlink team — <contact>Contact</contact> · <mail>support@trizlink.com</mail>', description: 'Home: the last lines. <contact> is a link to the contact page, <mail> the mail address' })}
            parts={{
              contact: (words) => <ExternalLink href="https://trizlink.com/contact">{words}</ExternalLink>,
              mail: (words) => <a href="mailto:support@trizlink.com">{words}</a>,
            }}
          />
        </p>
        <p>
          <Sentence
            text={translate({ id: 'home.updated', message: 'This page was last updated on <day>{day}</day>.', description: 'Home: the last line. {day} is a date, written the way the language writes one' }, { day: dayIn(currentLocale, UPDATED) })}
            parts={{ day: (words) => <time dateTime={UPDATED}>{words}</time> }}
          />
        </p>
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
      title={translate({ id: 'home.title', message: 'Short links, bio pages and click reports', description: 'Home: the title in the browser’s tab and in search results' })}
      description={siteWords.description}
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
