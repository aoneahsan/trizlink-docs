import type { ReactNode } from 'react';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { ThemeClassNames } from '@docusaurus/theme-common';
import type { Props } from '@theme/LastUpdated';

import { languageOf, SOURCE } from '../../../../lib/languages';

/**
 * The theme's "Last updated on Dec 31, 2026", written out for its date: the theme asks the browser for plain `ar`, and
 * which digits that means depends on the browser's age. `src/lib/languages.ts` names them, so the built page and every
 * browser print the same day.
 */
export default function LastUpdated({ lastUpdatedAt }: Props): ReactNode {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const tag = currentLocale === SOURCE ? SOURCE : languageOf(currentLocale).tag;
  const day = lastUpdatedAt ? new Date(lastUpdatedAt) : undefined;
  const date = day && (
    <b>
      <time dateTime={day.toISOString()} itemProp="dateModified">
        {new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(day)}
      </time>
    </b>
  );
  return (
    <span className={ThemeClassNames.common.lastUpdated}>
      <Translate
        id="theme.lastUpdated.lastUpdatedAtBy"
        description="The sentence used to display when a page has been last updated, and by who"
        values={{
          atDate: date ? <Translate id="theme.lastUpdated.atDate" description="The words used to describe on which date a page has been last updated" values={{ date }}>{' on {date}'}</Translate> : '',
          byUser: '',
        }}
      >
        {'Last updated{atDate}{byUser}'}
      </Translate>
    </span>
  );
}
