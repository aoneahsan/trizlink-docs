import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import { useLocation } from '@docusaurus/router';
import { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SiteMetadata from '@theme-original/SiteMetadata';

import { isPage } from '../../lib/known-page';

/**
 * The theme's head tags, on pages that exist.
 *
 * An address the site does not have gets a title and `noindex`, and nothing that says it is a page: the theme gave
 * `404.html` a canonical, an `og:url` and `hreflang` links naming `/404.html/` (found 2026-12-23), and would write the
 * mistyped address there once the page runs. `yarn seo:contract` checks the built file.
 */
export default function SiteMetadataForPages(): ReactNode {
  const { pathname } = useLocation();
  return isPage(pathname) ? <SiteMetadata /> : <NotFoundMetadata />;
}

/** Written out, because the theme's `PageMetadata` needs a route around it and these tags sit above the routes. */
function NotFoundMetadata(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const name = translate({ id: 'theme.NotFound.title', message: 'Page Not Found', description: 'The title of the 404 page' });
  const title = `${name} ${siteConfig.titleDelimiter} ${siteConfig.title}`;
  return (
    <Head>
      <title>{title}</title>
      <meta property="og:title" content={title} />
      <meta name="robots" content="noindex" />
    </Head>
  );
}
