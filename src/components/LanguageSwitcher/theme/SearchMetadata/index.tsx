import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SearchMetadata from '@theme-init/SearchMetadata';
import type { Props } from '@theme/SearchMetadata';

import { ONLINE } from '../../../../lib/languages';

/**
 * What the theme says in the head of every page about its language, and the page's other languages for whoever shows a
 * preview of a link. Open Graph has names of its own for them (`zh_CN`). The theme writes those tags with the page's
 * `lang`, earlier in the head, and these take their place.
 */
export default function SearchAndPreviews(props: Props): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return (
    <>
      <SearchMetadata {...props} />
      <Head>
        {ONLINE.filter(({ code }) => code !== currentLocale).map(({ code, og }) => <meta key={code} property="og:locale:alternate" content={og} />)}
      </Head>
    </>
  );
}
