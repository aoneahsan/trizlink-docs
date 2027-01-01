import { useEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';

import { MAIN_PRODUCTS, productHost } from '../../data/ecosystem';
import ExternalLink from './ExternalLink';
import { DETAILS, detailsLabel, DEVELOPER, visitLabel } from './labels';
import { useProductLines } from './useProductLines';
import styles from './ecosystem.module.css';

/** One card every 10 s. */
const TURN_MS = 10_000;
/** A scroll has stopped when nothing moves for this long; the position is read once, there. */
const SETTLE_MS = 120;
const STILL = '(prefers-reduced-motion: reduce)';

function watchHidden(onChange: () => void): () => void {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

function watchStill(onChange: () => void): () => void {
  const query = window.matchMedia(STILL);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/* Read from the boxes on screen, so it holds both ways: right to left, the row starts at its right edge and
   scrollLeft runs negative. */
const isRtl = (row: HTMLElement): boolean => getComputedStyle(row).direction === 'rtl';
function startOf(node: Element, rtl: boolean): number {
  const box = node.getBoundingClientRect();
  return rtl ? box.right : box.left;
}

/** "3 of 19": which card the row stands at, and each card's own place. */
const placeIn = (n: number, count: number): string => translate(
  { id: 'more.place', message: '{n} of {count}', description: 'More from Zaions: which card of how many. Both are numbers' },
  { n: String(n), count: String(count) },
);

/** The card nearest the row's start: the one the position names. */
function cardAtStart(row: HTMLElement): number {
  const rtl = isRtl(row);
  const start = startOf(row, rtl);
  let best = 0;
  let gap = Number.POSITIVE_INFINITY;
  Array.from(row.children).forEach((slide, index) => {
    const distance = Math.abs(startOf(slide, rtl) - start);
    if (distance < gap) {
      gap = distance;
      best = index;
    }
  });
  return best;
}

/** Scrolls the row so card `index` starts where the row starts; the index wraps both ways. */
function bringToStart(row: HTMLElement, index: number): void {
  const count = row.children.length;
  const slide = row.children[((index % count) + count) % count];
  if (slide === undefined) return;
  const rtl = isRtl(row);
  const behavior = window.matchMedia(STILL).matches ? 'auto' : 'smooth';
  row.scrollTo({ left: row.scrollLeft + startOf(slide, rtl) - startOf(row, rtl), behavior });
}

/** One card on; past the last card that can reach the start, back to the first. */
function turnForward(row: HTMLElement): void {
  const atEnd = Math.abs(row.scrollLeft) >= row.scrollWidth - row.clientWidth - 2;
  bringToStart(row, atEnd ? 0 : cardAtStart(row) + 1);
}

/**
 * "More from Zaions" above the footer of every docs page (`src/theme/Footer`): his main products, in his order, as on
 * trizlink.com. Every card is in the built page, so a reader without JavaScript and a crawler get every product and its
 * followed link. `/ecosystem` is the full list, so the band stands aside there.
 *
 * It turns one card every 10 s and holds still under the pointer, while focus is inside, after the stop button, in a
 * hidden tab and when the system asks for less motion. The position is the card at the row's start, read once a scroll
 * stops, whoever moved it, and it speaks only while the row holds still.
 */
export default function MoreFromZaions(): ReactNode {
  const track = useRef<HTMLDivElement>(null);
  const lineOf = useProductLines();
  const [at, setAt] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const hidden = useSyncExternalStore(watchHidden, () => document.hidden, () => false);
  const still = useSyncExternalStore(watchStill, () => window.matchMedia(STILL).matches, () => false);
  const moving = !stopped && !hovering && !focused && !hidden && !still;
  const count = MAIN_PRODUCTS.length;

  useEffect(() => {
    if (!moving) return undefined;
    // polling-exception: local-timer — the carousel's next card; no request is made
    const timer = window.setInterval(() => {
      if (track.current !== null) turnForward(track.current);
    }, TURN_MS);
    return () => window.clearInterval(timer);
  }, [moving]);

  /* The position follows whatever moved the row (an arrow, the turn, a swipe), once the scroll stops: a long jump is
     announced where it landed, not at every card it passed. */
  useEffect(() => {
    const row = track.current;
    if (row === null) return undefined;
    let settling: number | undefined;
    const onScroll = (): void => {
      window.clearTimeout(settling);
      settling = window.setTimeout(() => { setAt(cardAtStart(row)); }, SETTLE_MS);
    };
    row.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      row.removeEventListener('scroll', onScroll);
      window.clearTimeout(settling);
    };
  }, []);

  const forward = (): void => {
    if (track.current !== null) turnForward(track.current);
  };
  const backward = (): void => {
    const row = track.current;
    if (row === null) return;
    const from = cardAtStart(row);
    bringToStart(row, from === 0 ? count - 1 : from - 1);
  };
  const leaveFocus = (event: FocusEvent<HTMLElement>): void => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
  };

  return (
    <section
      data-later
      id="more-from-zaions"
      className={styles.band}
      aria-roledescription={translate({ id: 'more.carousel', message: 'carousel', description: 'Read out as the kind of thing the row of products is' })}
      aria-labelledby="more-from-zaions-title"
      onPointerEnter={() => { setHovering(true); }}
      onPointerLeave={() => { setHovering(false); }}
      onFocus={() => { setFocused(true); }}
      onBlur={leaveFocus}
    >
      <div className="container">
        <div className={styles.top}>
          <div className={styles.heading}>
            {/* Plain headings: the theme's Heading adds a permalink anchor, which belongs on a guide, not on a carousel. */}
            <h2 id="more-from-zaions-title">{translate({ id: 'more.title', message: 'More from Zaions', description: 'The heading over the row of other products, above every page’s footer' })}</h2>
            <p>{translate({ id: 'more.lede', message: 'The people who make Trizlink make these too. Each card opens the product’s own site.', description: 'More from Zaions: the line under the heading' })}</p>
          </div>
          <div className={styles.controls}>
            <p className={styles.position} aria-live={moving ? 'off' : 'polite'}>{placeIn(at + 1, count)}</p>
            <button type="button" className={styles.control} aria-label={translate({ id: 'more.previous', message: 'Previous products', description: 'More from Zaions: the button that goes back' })} onClick={backward}>
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className={styles.control}
              aria-label={stopped
                ? translate({ id: 'more.start', message: 'Let the cards move', description: 'More from Zaions: the button while the row stands still' })
                : translate({ id: 'more.stop', message: 'Stop the cards moving', description: 'More from Zaions: the button while the row moves by itself' })}
              onClick={() => { setStopped((was) => !was); }}
            >
              <span aria-hidden="true">{stopped ? '▶\uFE0E' : '❚❚'}</span>
            </button>
            <button type="button" className={styles.control} aria-label={translate({ id: 'more.next', message: 'Next products', description: 'More from Zaions: the button that goes on' })} onClick={forward}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <div ref={track} className={styles.row}>
          {MAIN_PRODUCTS.map((product, index) => (
            <div
              key={product.id}
              className={styles.slide}
              role="group"
              aria-roledescription={translate({ id: 'more.slide', message: 'slide', description: 'Read out as the kind of thing one card in the row is' })}
              aria-label={placeIn(index + 1, count)}
            >
              <div className={styles.name}>
                <span className={styles.mark}>
                  <img
                    src={`/img/ecosystem/${product.id}.svg`}
                    alt=""
                    width={32}
                    height={32}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </span>
                <div>
                  {product.kind === 'developer' && <p className={styles.kind}>{DEVELOPER}</p>}
                  <h3>{product.name}</h3>
                </div>
              </div>
              <p className={styles.line}>{lineOf(product.id)}</p>
              <div className={styles.foot}>
                <p className={styles.host}>{productHost(product)}</p>
                <div className={styles.actions}>
                  <ExternalLink href={product.url} className={styles.visit}>{visitLabel(product)}</ExternalLink>
                  <Link to={`/ecosystem/${product.id}/`} className={styles.details} aria-label={detailsLabel(product)}>
                    {DETAILS}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.all}>
          <Link to="/ecosystem/" className={styles.allButton}>{translate({ id: 'more.all', message: 'See all products from Zaions', description: 'More from Zaions: the button to the full list' })}</Link>
          <Link to="/about-developer/" className={styles.details}>{translate({ id: 'about.link', message: 'About the developer', description: 'The link to the page about the developer of Trizlink' })}</Link>
        </div>
      </div>
    </section>
  );
}
