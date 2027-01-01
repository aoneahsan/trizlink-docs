import type { ReactNode } from 'react';
import Copyright from '@theme-init/Footer/Copyright';
import type { Props } from '@theme/Footer/Copyright';

import LanguageSwitcher from '../../..';
import LanguageSaved from '../../../LanguageSaved';
import styles from '../../../styles.module.css';

/** The footer's last line, the language button first on it. */
export default function LanguageAndCopyright(props: Props): ReactNode {
  return (
    <div className={styles.lastLine}>
      <LanguageSwitcher place="footer" />
      <Copyright {...props} />
      <LanguageSaved />
    </div>
  );
}
