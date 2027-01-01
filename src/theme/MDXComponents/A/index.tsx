import type { ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import A from '@theme-original/MDXComponents/A';
import type { Props } from '@theme/MDXComponents/A';

import { inReadersLanguage } from '../../../lib/languages';
import { attributesFor } from '../../../lib/link-policy';

/**
 * Every Markdown link, bare `www.` addresses included, under the link law: our own products followed, every other
 * site `nofollow`. The theme's link adds `noopener noreferrer` to any off-site link and decides nothing else.
 */
export default function MDXA(props: Props): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return <A {...props} {...(props.href === undefined ? {} : { href: inReadersLanguage(props.href, currentLocale), ...attributesFor(props.href, props.rel) })} />;
}
