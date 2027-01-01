import type { ReactNode } from 'react';
import ColorModeToggle from '@theme-init/Navbar/ColorModeToggle';
import type { Props } from '@theme/Navbar/ColorModeToggle';

import LanguageSwitcher from '../../..';

/** The bar's theme switch with the globe beside it. A phone's bar has no theme switch, that is in its menu; the globe stays. */
export default function ThemeAndLanguage(props: Props): ReactNode {
  return (
    <>
      <ColorModeToggle {...props} />
      <LanguageSwitcher place="header" />
    </>
  );
}
