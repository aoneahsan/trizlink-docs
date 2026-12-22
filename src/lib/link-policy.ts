/**
 * Where a docs link goes, and whether it is ours: the link law on docs.trizlink.com.
 *
 * Our own products, docs and profiles are followed; every other site is `nofollow`. The web app holds the same rule
 * in `trizlink/src/lib/links.ts`, and the owned list below matches its list; change both together.
 *
 * | destination                            | target   | rel                            |
 * |----------------------------------------|----------|--------------------------------|
 * | this site · mailto: · tel: · #hash     | none     | none                           |
 * | our own product, docs site or profile  | `_blank` | `noopener`, followed           |
 * | any other site                         | `_blank` | `noopener noreferrer nofollow` |
 *
 * `noreferrer` stays off our own links on purpose: it would make our own analytics count the visit as direct.
 *
 * Markdown links reach this through `src/theme/MDXComponents/A`, and `yarn seo:contract` fails the build on any
 * built anchor whose `rel` disagrees with it, because a bare `www.` address in Markdown becomes a link by itself
 * (2026-12-22: `www.bl.ink` on the BL.INK guide shipped followed).
 */

/** The docs site's own origin. */
export const DOCS_ORIGIN = 'https://docs.trizlink.com';

export type LinkKind = 'internal' | 'owned' | 'third-party';

/**
 * Host and path prefixes of what is ours on hosts that also carry other people's pages: `github.com/aoneahsan` is
 * ours and `github.com/someone-else` is not. A Play listing is told apart by its query string, so a prefix is tested
 * against host, path and query together.
 */
const OWNED_PREFIXES: readonly string[] = [
  'aoneahsan.com/',
  'www.aoneahsan.com/',
  'trizlink.com/',
  'www.trizlink.com/',
  'zaions.com/',
  'www.zaions.com/',
  'github.com/aoneahsan',
  'www.npmjs.com/package/capacitor-auth-manager',
  'www.npmjs.com/~aoneahsan',
  'npmjs.com/~aoneahsan',
  'linkedin.com/in/aoneahsan',
  'www.linkedin.com/in/aoneahsan',
  'play.google.com/store/apps/details?id=com.trizlink.',
  'play.google.com/store/apps/details?id=com.aoneahsan.',
  'play.google.com/store/apps/details?id=com.zaions.',
  /* The roster's store and package pages are his too (2026-12-22): every product page lists them, and the link law
     makes each one followed. `yarn seo:contract` fails on any roster link this list would still call a third party. */
  'www.npmjs.com/package/native-update',
  'www.npmjs.com/package/strata-storage',
  'www.npmjs.com/package/macleanup',
  'www.npmjs.com/package/linux-cleanup',
  'pub.dev/packages/native_update',
  'chromewebstore.google.com/detail/ihafdbecgnhendhckoknblmcminoikdb',
  'chromewebstore.google.com/detail/ztools-text-utility-tools/olkionpeobbpgmlfigafppbkniomelle',
];

/** Every Zaions product sits on its own subdomain of one of these two domains; the dot keeps `not-aoneahsan.com` out. */
const OWNED_SUFFIXES: readonly string[] = ['.aoneahsan.com', '.zaions.com', '.trizlink.com'];

const NON_NAVIGATION = /^(mailto:|tel:|sms:|#)/i;

/**
 * Sorts a link into internal, ours or someone else's.
 *
 * @param href - the link as written, relative or absolute
 * @param rel - its `rel`, if any: `me` marks one of the owner's own profiles wherever it sits
 * @returns `internal` for this site and anything that is not a web address, else `owned` or `third-party`
 */
export function classifyHref(href: string, rel?: string | null): LinkKind {
  const trimmed = href.trim();
  if (trimmed.length === 0 || NON_NAVIGATION.test(trimmed)) return 'internal';
  let url: URL;
  try {
    url = new URL(trimmed, DOCS_ORIGIN);
  } catch {
    return 'internal';
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return 'internal';
  if (url.origin === DOCS_ORIGIN) return 'internal';
  if ((rel ?? '').split(/\s+/).includes('me')) return 'owned';
  const hostAndPath = `${url.host}${url.pathname}${url.search}`;
  const owned = OWNED_SUFFIXES.some((suffix) => url.host.endsWith(suffix))
    || OWNED_PREFIXES.some((prefix) => hostAndPath.startsWith(prefix));
  return owned ? 'owned' : 'third-party';
}

/** The `target` and `rel` an anchor to `href` must carry; empty for a link that stays on this site. */
export function attributesFor(href: string, rel?: string | null): { target?: '_blank'; rel?: string } {
  switch (classifyHref(href, rel)) {
    case 'internal':
      return {};
    case 'owned':
      return { target: '_blank', rel: 'noopener' };
    case 'third-party':
      return { target: '_blank', rel: 'noopener noreferrer nofollow' };
  }
}

/**
 * What is wrong with one built anchor under the link law, if anything.
 *
 * @param href - the anchor's `href`
 * @param rel - its `rel` as built
 * @returns a short reason, or `null` when the anchor obeys the law
 */
export function relProblem(href: string, rel: string): string | null {
  const kind = classifyHref(href, rel);
  const words = rel.toLowerCase().split(/\s+/);
  if (kind === 'third-party' && !words.includes('nofollow')) return `${href} is another site's page and is followed`;
  if (kind === 'owned' && (words.includes('nofollow') || words.includes('ugc') || words.includes('sponsored'))) return `${href} is ours and carries ${rel}`;
  return null;
}
