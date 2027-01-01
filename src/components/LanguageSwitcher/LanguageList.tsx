import { useLayoutEffect, type ReactNode, type RefObject } from 'react';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { Menu, MenuItem } from 'react-aria-components/Menu';
import { Popover } from 'react-aria-components/Popover';
import { setInteractionModality } from 'react-aria-components';

import { languageOf, ONLINE } from '../../lib/languages';
import { Icon } from '.';
import { chooseLanguage } from './choice';
import styles from './styles.module.css';

export interface LanguageListProps {
  readonly id: string;
  readonly label: string;
  readonly place: 'header' | 'footer';
  /** The button that opened the list: the list opens beside it. */
  readonly button: RefObject<HTMLButtonElement | null>;
  /** Whether a finger or a mouse opened it, and not a key. */
  readonly byPointer: boolean;
  readonly onClose: () => void;
}

/**
 * The one list of languages, each named in itself, the one in use ticked. Under the globe it opens downwards, from the
 * footer upwards, and on the other side where there is more room. React Aria takes its direction from the page's language;
 * the browser's own would open it at the wrong edge of a page written from the right.
 */
export default function LanguageList({ id, label, place, button, byPointer, onClose }: LanguageListProps): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const { pathname } = useLocation();
  /* React Aria came with this list, after the press that opened it. Told nothing, it takes the press for a key and draws
     the keyboard's ring. */
  useLayoutEffect(() => { if (byPointer) setInteractionModality('pointer'); }, [byPointer]);
  return (
    <I18nProvider locale={languageOf(currentLocale).tag}>
      <Popover
        triggerRef={button}
        isOpen
        onOpenChange={(isOpen) => { if (!isOpen) onClose(); }}
        placement={place === 'header' ? 'bottom end' : 'top start'}
        offset={6}
        containerPadding={8}
        className={styles.panel}
      >
        <Menu
          id={id}
          autoFocus
          aria-label={label}
          selectionMode="single"
          selectedKeys={[currentLocale]}
          onAction={(code) => { chooseLanguage(String(code), currentLocale, pathname); }}
          onClose={onClose}
          className={styles.list}
        >
          {ONLINE.map(({ code, name }) => (
            <MenuItem key={code} id={code} textValue={name} className={styles.item}>
              <span lang={code} dir="auto">{name}</span>
              {code === currentLocale && <Icon name="tick" size={16} />}
            </MenuItem>
          ))}
        </Menu>
      </Popover>
    </I18nProvider>
  );
}
