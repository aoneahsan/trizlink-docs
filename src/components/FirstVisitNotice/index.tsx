import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import { createStorageSlot } from '@docusaurus/theme-common';

import ExternalLink from '../ecosystem/ExternalLink';
import Sentence from '../Sentence';
import styles from './styles.module.css';

/** The day this browser first showed the bar, kept in the theme's own storage, beside its light or dark choice. */
const seen = createStorageSlot('trizlink-docs.notice-seen');

/** It leaves by itself after ten seconds; a pointer or the keyboard inside it holds the clock. */
const STAYS_MS = 10_000;

/**
 * The one quiet bar a first visit shows, the docs' twin of trizlink.com's: what using Trizlink agrees to, and that
 * these pages are counted. It is there only while they are (`src/theme/Root`).
 *
 * It is marked seen as it shows, so it never comes back, and it is never a dialog: the page under it stays usable, and
 * Okay, Escape or ten seconds close it.
 */
export default function FirstVisitNotice(): ReactNode {
  const [open, setOpen] = useState(false);

  // In the browser only: the built page never carries it, so nobody sees it flash and go.
  useEffect(() => {
    if (seen.get() !== null) return;
    seen.set(new Date().toISOString());
    // A browser that keeps nothing would be shown it on every page, so it is not shown at all.
    if (seen.get() !== null) setOpen(true);
  }, []);

  return open ? <Bar onClose={() => { setOpen(false); }} /> : null;
}

function Bar({ onClose }: { readonly onClose: () => void }): ReactNode {
  const bar = useRef<HTMLDivElement>(null);
  const clock = useRef<number | undefined>(undefined);
  const hold = useCallback((): void => { window.clearTimeout(clock.current); }, []);
  const run = useCallback((): void => {
    window.clearTimeout(clock.current);
    clock.current = window.setTimeout(onClose, STAYS_MS);
  }, [onClose]);
  const inside = (node: EventTarget | null): boolean => node instanceof Node && bar.current?.contains(node) === true;

  useEffect(() => {
    run();
    return hold;
  }, [run, hold]);

  return (
    <div className={styles.wrap}>
      <div
        ref={bar}
        role="status"
        aria-live="polite"
        className={styles.bar}
        onPointerEnter={hold}
        onPointerLeave={() => { if (!inside(document.activeElement)) run(); }}
        onFocus={hold}
        onBlur={(event) => { if (!inside(event.relatedTarget)) run(); }}
        onKeyDown={(event) => { if (event.key === 'Escape') onClose(); }}
      >
        <div className={styles.text}>
          <p>
            <Sentence
              text={translate({ id: 'notice.agree', message: 'By using Trizlink, you agree to our <privacy>Privacy Policy</privacy> and <terms>Terms of Service</terms>.', description: 'The first-visit bar: the words in <privacy> and <terms> are links to the two documents on trizlink.com' })}
              parts={{
                privacy: (words) => <ExternalLink href="https://trizlink.com/privacy-policy">{words}</ExternalLink>,
                terms: (words) => <ExternalLink href="https://trizlink.com/terms">{words}</ExternalLink>,
              }}
            />
          </p>
          <p>
            <Sentence
              text={translate({ id: 'notice.counted', message: 'We count which of these pages are read, to make them better. <details>What is counted</details>', description: 'The first-visit bar’s second line: the words in <details> are a link to the privacy page of these docs' })}
              parts={{ details: (words) => <Link to="/about/privacy-and-data/#these-docs">{words}</Link> }}
            />
          </p>
        </div>
        <button type="button" className={`button button--secondary ${styles.okay}`} onClick={onClose}>
          {translate({ id: 'notice.okay', message: 'Okay', description: 'The first-visit bar’s one button' })}
        </button>
      </div>
    </div>
  );
}
