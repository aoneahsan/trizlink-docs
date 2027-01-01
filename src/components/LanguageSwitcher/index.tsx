import { useRef, useState, useId, type ComponentType, type ReactNode } from 'react';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import { languageOf } from '../../lib/languages';
import type { LanguageListProps } from './LanguageList';
import styles from './styles.module.css';

const ICONS = {
  globe: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18', 'M3 12h18', 'M12 3a14.5 14.5 0 0 1 0 18', 'M12 3a14.5 14.5 0 0 0 0 18'],
  chevron: ['M6 9l6 6 6-6'],
  tick: ['M5 12.5l4.5 4.5L19 7.5'],
  close: ['M6 6l12 12M18 6L6 18'],
} as const;

/** One of the four pictures here, drawn in the colour of the text beside it. */
export function Icon({ name, size }: { readonly name: keyof typeof ICONS; readonly size: number }): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

/** The list with React Aria under it is a file of its own, which a page asks for once somebody is about to open it. */
const loadList = async (): Promise<ComponentType<LanguageListProps>> => (await import('./LanguageList')).default;

/**
 * The language button, drawn as on trizlink.com: a globe beside the theme switch of every page, and a button with the
 * language's own name on the footer's last line. Both open the one list (`LanguageList`).
 *
 * @param props.place - where it stands: `header` is the globe, `footer` the button with the name
 */
export default function LanguageSwitcher({ place }: { readonly place: 'header' | 'footer' }): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const [isOpen, setOpen] = useState(false);
  const [byPointer, setByPointer] = useState(false);
  const [List, setList] = useState<ComponentType<LanguageListProps> | null>(null);
  const label = translate({ id: 'language.title', message: 'Language', description: 'Read out for the language button, and the name of the list it opens' });

  const open = (): void => {
    // Safari gives a pressed button no focus, and the list hands the focus back to whatever had it.
    button.current?.focus();
    setOpen(true);
    loadList().then((Loaded) => { setList(() => Loaded); }, () => {
      // The docs were published anew while this page stood open, and the file has another name now. Following a link loads
      // the page again then, and so does this. Without a connection there is nothing to load, and the page stays.
      if (navigator.onLine) window.location.reload();
      else setOpen(false);
    });
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className={place === 'header' ? styles.globe : styles.named}
        aria-label={place === 'header' ? label : undefined}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen && List !== null ? listId : undefined}
        onPointerEnter={() => { loadList().catch(() => undefined); }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          setByPointer(false);
          open();
        }}
        onClick={({ detail }) => {
          // A key that presses a button counts no clicks.
          setByPointer(detail > 0);
          if (isOpen) setOpen(false);
          else open();
        }}
      >
        <Icon name="globe" size={place === 'header' ? 20 : 16} />
        {place === 'footer' && (
          <>
            <span className="sr-only">{label}</span>
            <span lang={currentLocale} dir="auto">{languageOf(currentLocale).name}</span>
            <Icon name="chevron" size={16} />
          </>
        )}
      </button>
      {isOpen && List !== null && <List id={listId} label={label} place={place} button={button} byPointer={byPointer} onClose={() => { setOpen(false); }} />}
    </>
  );
}
