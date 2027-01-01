import { useEffect, useState, type ComponentType, type ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import { hasJustChosen } from './choice';

/** On the page a choice has just opened: one line that the language is saved (`SavedNote`). Anywhere else, nothing. */
export default function LanguageSaved(): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const [Note, setNote] = useState<ComponentType | null>(null);
  useEffect(() => {
    if (hasJustChosen(currentLocale)) import('./SavedNote').then((loaded) => { setNote(() => loaded.default); }, () => undefined);
  }, [currentLocale]);
  return Note !== null && <Note />;
}
