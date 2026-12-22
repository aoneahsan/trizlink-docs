import type { ComponentProps, ReactNode } from 'react';
import Link from '@docusaurus/Link';

import { attributesFor } from '../../lib/link-policy';

type Props = Omit<ComponentProps<typeof Link>, 'href' | 'to' | 'target' | 'rel'> & { readonly href: string };

/**
 * A link that leaves the docs, under the link law (`src/lib/link-policy.ts`): our own products and profiles open in a
 * new tab and are followed, any other site is `nofollow`. The theme's own link would add `noreferrer` to every
 * off-site link, ours included, so the policy's attributes are passed last and win.
 */
export default function ExternalLink({ href, children, ...rest }: Props): ReactNode {
  return (
    <Link href={href} {...rest} {...attributesFor(href)}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </Link>
  );
}
