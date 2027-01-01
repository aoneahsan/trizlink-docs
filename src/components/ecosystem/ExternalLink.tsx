import type { ComponentProps, ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import { inReadersLanguage } from '../../lib/languages';
import { attributesFor } from '../../lib/link-policy';

type Props = Omit<ComponentProps<typeof Link>, 'href' | 'to' | 'target' | 'rel'> & { readonly href: string };

/**
 * A link that leaves the docs, under the link law (`src/lib/link-policy.ts`): our own products and profiles open in a
 * new tab and are followed, any other site is `nofollow`. The theme's own link would add `noreferrer` to every
 * off-site link, ours included, so the policy's attributes are passed last and win. A public page of trizlink.com opens
 * in the language these docs are being read in, once it has that language.
 */
export default function ExternalLink({ href, children, ...rest }: Props): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return (
    <Link href={inReadersLanguage(href, currentLocale)} {...rest} {...attributesFor(href)}>
      {children}
      <span className="sr-only"> {translate({ id: 'link.newTab', message: '(opens in a new tab)', description: 'Read out after a link’s words, when it leaves these docs' })}</span>
    </Link>
  );
}
