import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

import {
  APP_MAP, BUILDING, BUILDING_LIMITS, CONCEPTS, DATA, FIRST_TASK, GLOSSARY, MOVING, PRINTED, SETUP, TROUBLE,
  type HomeItem, type HomeSection,
} from '@site/src/data/home-guide';
import styles from '@site/src/pages/index.module.css';

import ExternalLink from './ecosystem/ExternalLink';

/**
 * The docs home's added sections (2026-12-22). 🔴 NO NEW VISUAL STYLE: the numbered rail is `styles.steps` from
 * Start here, the titled grid is `styles.questions`, the bordered list is `styles.guides`. Every heading has an id.
 * A docs path is a plain `Link`, which `onBrokenLinks: 'throw'` checks at build time; a web address is an `ExternalLink`.
 */

/** A section wrapper matching Start here and Guides. */
function Section({ id, of: { title, lede }, children }: { id: string; of: HomeSection; children: ReactNode }): ReactNode {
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
        <li key={item.id}>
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
        <div key={item.id}>
          <h3 id={`${prefix}-${item.id}`}>{item.to === undefined ? item.title : <Link to={item.to}>{item.title}</Link>}</h3>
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
        <li key={item.id}>
          <Title item={item} />
          {item.where !== undefined && <code>{item.where}</code>}
          <span>{item.body}</span>
        </li>
      ))}
    </ul>
  );
}

export function SetUp(): ReactNode {
  return <Section id="set-up" of={SETUP}><Steps items={SETUP.items} /></Section>;
}

export function FirstTask(): ReactNode {
  return <Section id="first-task" of={FIRST_TASK}><Steps items={FIRST_TASK.items} /></Section>;
}

export function Concepts(): ReactNode {
  return <Section id="concepts" of={CONCEPTS}><Topics items={CONCEPTS.items} prefix="concept" /></Section>;
}

export function AppMap(): ReactNode {
  return <Section id="app-map" of={APP_MAP}><List items={APP_MAP.items} /></Section>;
}

export function Building(): ReactNode {
  return (
    <Section id="building" of={BUILDING}>
      <Topics items={BUILDING.items} prefix="build" />
      <p className={styles.limitBody}>{BUILDING_LIMITS}</p>
    </Section>
  );
}

export function Troubleshooting(): ReactNode {
  return <Section id="troubleshooting" of={TROUBLE}><List items={TROUBLE.items} /></Section>;
}

export function Glossary(): ReactNode {
  return <Section id="glossary" of={GLOSSARY}><List items={GLOSSARY.items} /></Section>;
}

export function Moving(): ReactNode {
  return <Section id="moving" of={MOVING}><Steps items={MOVING.items} /></Section>;
}

export function YourData(): ReactNode {
  return <Section id="your-data" of={DATA}><Topics items={DATA.items} prefix="data" /></Section>;
}

export function PrintedLinks(): ReactNode {
  return <Section id="printed-links" of={PRINTED}><Topics items={PRINTED.items} prefix="printed" /></Section>;
}
