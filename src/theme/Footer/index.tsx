import type { ReactNode } from 'react';
import Footer from '@theme-original/Footer';
import { useLocation } from '@docusaurus/router';

import MoreFromZaions from '../../components/ecosystem/MoreFromZaions';
import { withoutLanguage } from '../../lib/languages';

/** The theme's footer, with the other Zaions products above it. `/ecosystem` is that list already. */
export default function FooterWithProducts(): ReactNode {
  const { pathname } = useLocation();
  return (
    <>
      {withoutLanguage(pathname).replace(/\/$/, '') === '/ecosystem' ? null : <MoreFromZaions />}
      <Footer />
    </>
  );
}
