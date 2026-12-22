import type { ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import { analyticsIds, isCounting, type AnalyticsIds } from '../lib/analytics-ids';

/**
 * Shows its words only when they are true of the build being read: a tool's own lines while that tool is on, `anything`
 * while any is, `nothing` while none is. The privacy page is written with it, so that page can never describe a counter
 * this copy of the site does not have, or stay silent about one it does.
 */
export default function Counted({ by, children }: { readonly by: keyof AnalyticsIds | 'anything' | 'nothing'; readonly children: ReactNode }): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const ids = analyticsIds(siteConfig.customFields);
  const shown = by === 'nothing' ? !isCounting(ids) : by === 'anything' ? isCounting(ids) : ids[by] !== '';
  return shown ? <>{children}</> : null;
}
