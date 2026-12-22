import roster from './ecosystem.json';

/**
 * The products from Zaions as these docs show them: the owner's roster (`projects-finalization-record`
 * `ecosystem/products.json`), vendored as `ecosystem.json` with the commit it came from (`sourceCommit`). The web
 * app vendors the same file (`trizlink/src/data/ecosystem.json`) and orders it the same way, so trizlink.com and
 * docs.trizlink.com list the products in one order.
 *
 * 🔴 TRIZLINK NEVER LISTS ITSELF, IN TWO LAYERS: the vendored file leaves it out, and `fromRoster` drops it again, so
 * an old or hand-edited copy still cannot put it on its own site. `yarn seo:contract` fails the build when either
 * layer would let it through.
 */

/** This product. */
export const OWN_PRODUCT_ID = 'trizlink';

/** Where a product can be had, as the roster names it. */
export type PlatformKey =
  | 'web' | 'playStore' | 'chromeWebStore' | 'npm' | 'npmReactNative' | 'pubDev' | 'desktop' | 'docs' | 'github';

export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  /** `developer` for his portfolio: a person, so the card says Developer and the button names the site. */
  readonly kind: string | null;
  readonly url: string;
  readonly docsUrl: string | null;
  /** The roster's store and package links, in its own order. */
  readonly platforms: Readonly<Record<string, string>>;
  /** His main list, 1 first; null for a product shown only on `/ecosystem`. */
  readonly mainOrder: number | null;
  /** What the Visit button names when the row is a person ("aoneahsan.com"). */
  readonly visitName: string | null;
}

/** A vendored roster row, as `ecosystem.json` holds it. */
export type RosterRow = (typeof roster.products)[number];

/** The roster version this build carries. */
export const ECOSYSTEM_SOURCE = { commit: roster.sourceCommit, vendored: roster.vendored } as const;

/** Main products first in his order, then the rest by name (English collation, the order the web app uses). */
function byPlace(a: EcosystemProduct, b: EcosystemProduct): number {
  if (a.mainOrder !== null && b.mainOrder !== null) return a.mainOrder - b.mainOrder;
  if (a.mainOrder !== null) return -1;
  if (b.mainOrder !== null) return 1;
  return a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
}

/**
 * The roster's rows as these docs show them: Trizlink dropped again, his main products first, the rest by name.
 *
 * @param rows - vendored roster rows
 * @returns every product to list, in page order
 */
export function fromRoster(rows: readonly RosterRow[]): EcosystemProduct[] {
  return rows
    .map((row): EcosystemProduct => ({
      id: row.id,
      name: row.name,
      kind: row.kind,
      url: row.url,
      docsUrl: row.docsUrl,
      platforms: Object.fromEntries(
        Object.entries(row.platforms).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
      ),
      mainOrder: row.mainOrder,
      visitName: row.visitName,
    }))
    .filter((product) => product.id !== OWN_PRODUCT_ID)
    .sort(byPlace);
}

/** Every product `/ecosystem` lists. */
export const PRODUCTS: readonly EcosystemProduct[] = fromRoster(roster.products);

/** His main products, in his order: the band above the footer. */
export const MAIN_PRODUCTS: readonly EcosystemProduct[] = PRODUCTS.filter((product) => product.mainOrder !== null);

/** The address a card prints: the URL without its scheme or a closing slash, e.g. `rentparty.aoneahsan.com`. */
export function productHost(product: EcosystemProduct): string {
  return product.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

/** "Visit Rent Party", or the site's own name for a person ("Visit aoneahsan.com"). */
export function visitLabel(product: EcosystemProduct): string {
  return `Visit ${product.visitName ?? product.name}`;
}

const PLATFORM_LABEL: Readonly<Record<PlatformKey, string>> = {
  web: 'Web',
  playStore: 'Google Play',
  chromeWebStore: 'Chrome Web Store',
  npm: 'npm',
  npmReactNative: 'npm, React Native',
  pubDev: 'pub.dev',
  desktop: 'Desktop download',
  docs: 'Docs',
  github: 'GitHub',
};

const isPlatformKey = (key: string): key is PlatformKey => Object.hasOwn(PLATFORM_LABEL, key);

/** A platform's name as a chip or button says it. */
export function platformLabel(key: PlatformKey): string {
  return PLATFORM_LABEL[key];
}

/**
 * Where to get a product: its site first, then the roster's stores and packages in its order, then its docs. A product
 * whose address is one of those pages (a package with no site of its own) lists it once, under the page's own name.
 *
 * @param product - one roster product
 * @returns `[platform, href]` pairs in the order a page lists them
 */
export function productPlatforms(product: EcosystemProduct): readonly (readonly [PlatformKey, string])[] {
  const listed: (readonly [PlatformKey, string])[] = [];
  for (const [key, href] of Object.entries(product.platforms)) {
    if (key !== 'web' && key !== 'docs' && isPlatformKey(key)) listed.push([key, href]);
  }
  const site: (readonly [PlatformKey, string])[] = listed.some(([, href]) => href === product.url) ? [] : [['web', product.url]];
  return [...site, ...listed, ...(product.docsUrl === null ? [] : [['docs', product.docsUrl] as const])];
}

/** A fact as the page prints it: the roster's words, closed with a full stop when they have none. */
export function factSentence(text: string): string {
  return /[.!?]$/.test(text) ? text : `${text}.`;
}
