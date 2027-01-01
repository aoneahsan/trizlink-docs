import type { ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import NavbarNavLink from '@theme-original/NavbarItem/NavbarNavLink';
import type { Props } from '@theme/NavbarItem/NavbarNavLink';

import { inReadersLanguage } from '../../../lib/languages';
import { attributesFor } from '../../../lib/link-policy';

/** A navbar link, in the bar, its dropdown or the phone menu, under the link law (`src/lib/link-policy.ts`). */
export default function NavbarNavLinkByPolicy(props: Props): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return <NavbarNavLink {...props} {...(props.href === undefined ? {} : { href: inReadersLanguage(props.href, currentLocale), ...attributesFor(props.href) })} />;
}
