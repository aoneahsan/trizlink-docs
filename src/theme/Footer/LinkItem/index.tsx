import type { ReactNode } from 'react';
import LinkItem from '@theme-original/Footer/LinkItem';
import type { Props } from '@theme/Footer/LinkItem';

import { attributesFor } from '../../../lib/link-policy';

/** A footer link under the link law (`src/lib/link-policy.ts`); the theme passes an item's extra fields to its link. */
export default function FooterLinkByPolicy({ item }: Props): ReactNode {
  return <LinkItem item={item.href === undefined ? item : { ...item, ...attributesFor(item.href) }} />;
}
