import type { ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import LinkItem from '@theme-original/Footer/LinkItem';
import type { Props } from '@theme/Footer/LinkItem';

import { inReadersLanguage } from '../../../lib/languages';
import { attributesFor } from '../../../lib/link-policy';

/** A footer link under the link law (`src/lib/link-policy.ts`); the theme passes an item's extra fields to its link. */
export default function FooterLinkByPolicy({ item }: Props): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return <LinkItem item={item.href === undefined ? item : { ...item, href: inReadersLanguage(item.href, currentLocale), ...attributesFor(item.href) }} />;
}
