import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { translate } from '@docusaurus/Translate';

import { Icon } from '.';
import styles from './styles.module.css';

/** How long it stays, and how long it stays after a pointer has left it. */
const STAYS_MS = 4_500;
const AFTER_POINTER_MS = 3_000;

/** “Language saved.”, in the language just chosen. It leaves by itself; a pointer or the keyboard on it holds it. */
export default function SavedNote(): ReactNode {
  const [isHere, setHere] = useState(true);
  const [text, setText] = useState('');
  const clock = useRef<number | undefined>(undefined);
  const hold = useCallback((): void => { window.clearTimeout(clock.current); }, []);
  const leaveIn = useCallback((ms: number): void => {
    window.clearTimeout(clock.current);
    clock.current = window.setTimeout(() => { setHere(false); }, ms);
  }, []);

  // A screen reader reads what changes in a status that is there already, so the words come a moment after it.
  useEffect(() => {
    const words = window.setTimeout(() => {
      setText(translate({ id: 'language.saved', message: 'Language saved.', description: 'Shown for a few seconds after somebody has chosen a language, on the page in that language' }));
    }, 100);
    leaveIn(STAYS_MS);
    return () => { window.clearTimeout(words); hold(); };
  }, [hold, leaveIn]);

  return (
    <div className={styles.notes} role="status">
      {isHere && text !== '' && (
        <div className={styles.note} onPointerEnter={hold} onPointerLeave={() => { leaveIn(AFTER_POINTER_MS); }} onFocus={hold} onBlur={() => { leaveIn(AFTER_POINTER_MS); }}>
          <p>{text}</p>
          <button type="button" aria-label={translate({ id: 'theme.AnnouncementBar.closeButtonAriaLabel', message: 'Close', description: 'The ARIA label for close button of announcement bar' })} onClick={() => { setHere(false); }}>
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
