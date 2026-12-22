import type { ReactNode } from 'react';
import NavbarNavLink from '@theme-original/NavbarItem/NavbarNavLink';
import type { Props } from '@theme/NavbarItem/NavbarNavLink';

import { attributesFor } from '../../../lib/link-policy';

/** A navbar link, in the bar, its dropdown or the phone menu, under the link law (`src/lib/link-policy.ts`). */
export default function NavbarNavLinkByPolicy(props: Props): ReactNode {
  return <NavbarNavLink {...props} {...(props.href === undefined ? {} : attributesFor(props.href))} />;
}
