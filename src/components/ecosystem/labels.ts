import { translate } from '@docusaurus/Translate';

import type { EcosystemProduct, PlatformKey } from '../../data/ecosystem';

/** What the products' cards, tables and pages call their buttons and places, in the page's language. */

/** The list's own name: the heading of `/ecosystem`, the first step of each product's breadcrumb, the table's caption. */
export const PRODUCTS_TITLE = translate({ id: 'ecosystem.title', message: 'Products from Zaions', description: 'The heading of the page that lists every product from Zaions, and the link to it' });

export const DETAILS = translate({ id: 'ecosystem.details', message: 'Details', description: 'The link under a product to its page in these docs' });

export const DEVELOPER = translate({ id: 'ecosystem.developer', message: 'Developer', description: 'Stands over the name in place of a product’s kind, when the row is a person’s own site' });

/** "Visit Rent Party", or the site's own name for a person ("Visit aoneahsan.com"). */
export const visitLabel = (product: EcosystemProduct): string => translate(
  { id: 'ecosystem.visit', message: 'Visit {name}', description: 'The button that opens a product’s own site. {name} is the product’s name, or a web address when it is a person’s site' },
  { name: product.visitName ?? product.name },
);

/** What a screen reader says for "Details" under a product, so that every one of them has a name of its own. */
export const detailsLabel = (product: EcosystemProduct): string => translate(
  { id: 'ecosystem.detailsOf', message: 'Details about {name}', description: 'Read out for the link "Details" under a product' },
  { name: product.name },
);

const PLATFORM_LABEL: Readonly<Record<PlatformKey, string>> = {
  web: translate({ id: 'ecosystem.platform.web', message: 'Web', description: 'A place to get a product: in the browser' }),
  playStore: 'Google Play',
  chromeWebStore: 'Chrome Web Store',
  npm: 'npm',
  npmReactNative: 'npm, React Native',
  pubDev: 'pub.dev',
  desktop: translate({ id: 'ecosystem.platform.desktop', message: 'Desktop download', description: 'A place to get a product: a program for a computer' }),
  docs: translate({ id: 'ecosystem.platform.docs', message: 'Docs', description: 'A place to get a product’s documentation' }),
  github: 'GitHub',
};

/** A platform's name as a chip or button says it. */
export const platformLabel = (key: PlatformKey): string => PLATFORM_LABEL[key];
