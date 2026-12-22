import type { ReactNode } from 'react';
import Footer from '@theme-original/Footer';
import { useLocation } from '@docusaurus/router';

import MoreFromZaions from '../../components/ecosystem/MoreFromZaions';

/** The theme's footer, with the other Zaions products above it. `/ecosystem` is that list already. */
export default function FooterWithProducts(): ReactNode {
  const { pathname } = useLocation();
  return (
    <>
      {pathname.replace(/\/$/, '') === '/ecosystem' ? null : <MoreFromZaions />}
      <Footer />
    </>
  );
}
