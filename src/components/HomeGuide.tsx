import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import {
  APP_MAP, BUILDING, BUILDING_LIMITS, CONCEPTS, DATA, DATA_LEDE, FIRST_TASK, FIRST_TASK_LEDE, GLOSSARY, MOVING,
  MOVING_LEDE, PRINTED, PRINTED_LEDE, SETUP, SETUP_LEDE, TROUBLE, TROUBLE_LEDE, type HomeItem,
} from '@site/src/data/home-guide';
import styles from '@site/src/pages/index.module.css';

import ExternalLink from './ecosystem/ExternalLink';

/**
 * The docs home's added sections (2026-12-22). 🔴 NO NEW VISUAL STYLE: the numbered rail is `styles.steps` from
 * Start here, the titled grid is `styles.questions`, the bordered list is `styles.guides`. Every heading has an id.
 * A docs path is a plain `Link`, which `onBrokenLinks: 'throw'` checks at build time; a web address is an `ExternalLink`.
 */

/** A section wrapper matching Start here and Guides. */
function Section({ id, title, lede, children }: { id: string; title: string; lede?: string; children: ReactNode }): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" id={id} className={styles.sectionTitle}>{title}</Heading>
        {lede !== undefined && <p className={styles.limitBody}>{lede}</p>}
        {children}
      </div>
    </section>
  );
}

/** A stable heading id from a title: lowercase words joined by hyphens. */
function slug(prefix: string, title: string): string {
  return `${prefix}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

/** The title as a link when the item names a page, plain text otherwise. */
function Title({ item }: { item: HomeItem }): ReactNode {
  if (item.to === undefined) return <strong>{item.title}</strong>;
  return item.to.startsWith('http')
    ? <ExternalLink href={item.to}><strong>{item.title}</strong></ExternalLink>
    : <Link to={item.to}><strong>{item.title}</strong></Link>;
}

function Steps({ items }: { items: readonly HomeItem[] }): ReactNode {
  return (
    <ol className={styles.steps}>
      {items.map((item) => (
        <li key={item.title}>
          <Title item={item} />
          <p>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

function Topics({ items, prefix }: { items: readonly HomeItem[]; prefix: string }): ReactNode {
  return (
    <div className={styles.questions}>
      {items.map((item) => (
        <div key={item.title}>
          <h3 id={slug(prefix, item.title)}>{item.to === undefined ? item.title : <Link to={item.to}>{item.title}</Link>}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function List({ items }: { items: readonly HomeItem[] }): ReactNode {
  return (
    <ul className={styles.guides}>
      {items.map((item) => (
        <li key={item.title}>
          <Title item={item} />
          {item.where !== undefined && <code>{item.where}</code>}
          <span>{item.body}</span>
        </li>
      ))}
    </ul>
  );
}

export function SetUp(): ReactNode {
  return <Section id="set-up" title="Set up your account" lede={SETUP_LEDE}><Steps items={SETUP} /></Section>;
}

export function FirstTask(): ReactNode {
  return <Section id="first-task" title="Your first task: a link you can print" lede={FIRST_TASK_LEDE}><Steps items={FIRST_TASK} /></Section>;
}

export function Concepts(): ReactNode {
  return <Section id="concepts" title="How the pieces fit together"><Topics items={CONCEPTS} prefix="concept" /></Section>;
}

export function AppMap(): ReactNode {
  return <Section id="app-map" title="Where things are in the app"><List items={APP_MAP} /></Section>;
}

export function Building(): ReactNode {
  return (
    <Section id="building" title="Building on Trizlink">
      <Topics items={BUILDING} prefix="build" />
      <p className={styles.limitBody}>{BUILDING_LIMITS}</p>
    </Section>
  );
}

export function Troubleshooting(): ReactNode {
  return <Section id="troubleshooting" title="When something looks wrong" lede={TROUBLE_LEDE}><List items={TROUBLE} /></Section>;
}

export function Glossary(): ReactNode {
  return <Section id="glossary" title="Glossary"><List items={GLOSSARY} /></Section>;
}

export function Moving(): ReactNode {
  return <Section id="moving" title="Moving your links from another tool" lede={MOVING_LEDE}><Steps items={MOVING} /></Section>;
}

export function YourData(): ReactNode {
  return <Section id="your-data" title="Your data, and taking it out" lede={DATA_LEDE}><Topics items={DATA} prefix="data" /></Section>;
}

export function PrintedLinks(): ReactNode {
  return <Section id="printed-links" title="Keeping printed links alive" lede={PRINTED_LEDE}><Topics items={PRINTED} prefix="printed" /></Section>;
}
