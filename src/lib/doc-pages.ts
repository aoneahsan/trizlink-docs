/**
 * What lies in `docs/` and is no page: the site leaves it out, and no language has to have it.
 *
 * `docs/` holds the published pages and also the records kept beside them at fixed paths (`MANUAL-TASKS.md`,
 * `DONE-TASKS.md`). This repository is public, its site must not publish those. 🔴 Every such file has to be named here:
 * `DONE-TASKS.md` was a public page for a while (`build/DONE-TASKS.html`, with a line in `sitemap.xml`) because it was
 * not, and the build's output showed it, not this list.
 *
 * The docs plugin's `exclude` replaces the plugin's own list, so that is repeated here first.
 */
export const NOT_PAGES: string[] = [
  '**/_*.{js,jsx,ts,tsx,md,mdx}',
  '**/_*/**',
  '**/*.test.{js,jsx,ts,tsx}',
  '**/__tests__/**',
  'MANUAL-TASKS.md',
  'DONE-TASKS.md',
  'PACKAGES.md',
  // Internal feature plans are task records, not public documentation.
  'features/**/00-*.md',
  // The record of search-console work, at the same path in every docs repository.
  'search-consoles/**',
];

/** What is written for a reader between the two `---` lines at the top of a page. The rest there are addresses and settings. */
export const WORDS_ON_TOP: readonly string[] = ['title', 'title_meta', 'description', 'sidebar_label'];
