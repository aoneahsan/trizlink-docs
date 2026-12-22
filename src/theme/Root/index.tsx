import type { ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type { Props } from '@theme/Root';

import FirstVisitNotice from '../../components/FirstVisitNotice';
import { analyticsIds, isCounting } from '../../lib/analytics-ids';

/** Around every page, and kept while a reader moves between them, so the first-visit bar outlives the page it opened on. */
export default function Root({ children }: Props): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <>
      {children}
      {isCounting(analyticsIds(siteConfig.customFields)) && <FirstVisitNotice />}
    </>
  );
}
