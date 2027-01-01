import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import Heading from '@theme/Heading';
import type { Props } from '@theme/NotFound/Content';

/**
 * What an address without a page shows, in the theme's own place for it. The theme's text asks the reader to write to
 * whoever set the link; somebody who came for an answer gets the list of all pages and the first one instead.
 *
 * The title keeps the theme's id, because the theme has it in every language. The sentence has an id of its own: under the
 * theme's, each language would print the theme's sentence again.
 */
export default function NotFoundContent({ className }: Props): ReactNode {
  return (
    <main className={clsx('container margin-vert--xl', className)}>
      <div className="row">
        <div className="col col--6 col--offset-3">
          <Heading as="h1" className="hero__title">
            <Translate id="theme.NotFound.title" description="The title of the 404 page">Page not found</Translate>
          </Heading>
          <p>
            <Translate id="notFound.body" description="The sentence of the 404 page">
              There is nothing at this address. It may have moved, or it was mistyped.
            </Translate>
          </p>
          <p>
            <Link to="/sitemap/" className="button button--primary button--lg margin-right--md margin-bottom--md">
              <Translate id="notFound.all" description="The button of the 404 page that opens the list of all pages">See every page</Translate>
            </Link>
            <Link to="/intro/" className="button button--outline button--primary button--lg margin-bottom--md">
              <Translate id="notFound.start" description="The button of the 404 page that opens the first page">Start from the first page</Translate>
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
