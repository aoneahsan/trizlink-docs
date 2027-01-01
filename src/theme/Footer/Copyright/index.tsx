import type { ReactNode } from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Copyright from '@theme-original/Footer/Copyright';
import type { Props } from '@theme/Footer/Copyright';

/**
 * The footer's last lines. The year of the build goes where the words say `{year}`, so a language writes the line once
 * and no translation stays behind in an old year.
 */
export default function CopyrightOfThisYear({ copyright }: Props): ReactNode {
  const { siteConfig: { customFields } } = useDocusaurusContext();
  return <Copyright copyright={copyright.replace('{year}', String(customFields?.['year']))} />;
}
