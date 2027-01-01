/**
 * The ten languages of these docs, and which of them are ready: the one place that says so.
 *
 * A language is its files under `i18n/<code>/` (`TRANSLATING.md` lists them) and its code in `COMPLETE`. The build, the
 * language button, `hreflang`, `sitemap.xml` and the checks all read these lists. A language that is not in `COMPLETE`
 * has no page, no address and no link, and nobody sees that it is being written.
 *
 * Node reads this file as it is (the site's configuration, `yarn lang:check`), and so does the browser's bundle.
 */

export interface Language {
  /** Its name in an address (`/pt-BR/`), in `<html lang>` and in `hreflang`. */
  readonly code: string;
  /** Its name in itself, as its readers look for it. */
  readonly name: string;
  /** What dates and numbers are written with: Arabic and Urdu keep the digits every address and price here has. */
  readonly tag: string;
  readonly dir: 'ltr' | 'rtl';
  /** Its name in Open Graph, which has a list of its own. */
  readonly og: string;
}

export const LANGUAGES = [
  { code: 'en', name: 'English', tag: 'en-GB', dir: 'ltr', og: 'en_US' },
  { code: 'zh-Hans', name: '简体中文', tag: 'zh-Hans-CN', dir: 'ltr', og: 'zh_CN' },
  { code: 'hi', name: 'हिन्दी', tag: 'hi-IN', dir: 'ltr', og: 'hi_IN' },
  { code: 'es', name: 'Español', tag: 'es-419', dir: 'ltr', og: 'es_LA' },
  { code: 'ar', name: 'العربية', tag: 'ar-u-nu-latn', dir: 'rtl', og: 'ar_AR' },
  { code: 'fr', name: 'Français', tag: 'fr-FR', dir: 'ltr', og: 'fr_FR' },
  { code: 'pt-BR', name: 'Português (Brasil)', tag: 'pt-BR', dir: 'ltr', og: 'pt_BR' },
  { code: 'ru', name: 'Русский', tag: 'ru-RU', dir: 'ltr', og: 'ru_RU' },
  { code: 'ja', name: '日本語', tag: 'ja-JP', dir: 'ltr', og: 'ja_JP' },
  { code: 'ur', name: 'اردو', tag: 'ur-PK-u-nu-latn', dir: 'rtl', og: 'ur_PK' },
] as const satisfies readonly Language[];

export type LanguageCode = (typeof LANGUAGES)[number]['code'];

/** The language every page is written in first. Its pages sit at `/`, without a code. */
export const SOURCE = 'en' satisfies LanguageCode;

/**
 * The languages that are ready: every page and every word of them is there, and `yarn lang:check <code>` says so.
 * Adding a code here puts that language online with the next build, and the build fails while anything of it is missing.
 */
export const COMPLETE: readonly LanguageCode[] = ['en'];

/**
 * The languages trizlink.com has. A link from these docs to one of its public pages keeps the reader's language once
 * that language is in this list, and leads to the English page until then.
 */
export const APP_COMPLETE: readonly LanguageCode[] = ['en'];

/** The ready languages in the order every list shows them. */
export const ONLINE: readonly Language[] = LANGUAGES.filter(({ code }) => COMPLETE.includes(code));

/** Where a browser keeps the language its reader chose in the list. A script in the head reads it before the page is painted. */
export const CHOICE_KEY = 'trizlink-docs.language';

/**
 * One language's row.
 *
 * @param code - a language's code, exactly as the table has it
 * @returns its name, tag and direction
 */
export function languageOf(code: string): Language {
  const found = LANGUAGES.find((language) => language.code === code);
  if (found === undefined) throw new Error(`languages: there is no "${code}" in src/lib/languages.ts`);
  return found;
}

/** What stands before a page's path in a language: `/es` for Spanish, nothing for English. */
export const prefixOf = (code: string): string => (code === SOURCE ? '' : `/${code}`);

/** A page's path without its language, so a rule about `/apps/` holds for `/es/apps/` too. */
export function withoutLanguage(pathname: string): string {
  const first = pathname.split('/')[1] ?? '';
  return first !== SOURCE && LANGUAGES.some(({ code }) => code === first) ? pathname.slice(first.length + 1) || '/' : pathname;
}

/** A day as a page prints it, "22 December 2026" in English: the same on the build machine and in every browser. */
export function dayIn(code: string, day: string): string {
  const format = new Intl.DateTimeFormat(languageOf(code).tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return format.format(new Date(`${day}T12:00:00Z`));
}

const APP_ORIGIN = 'https://trizlink.com';

/** The public pages of trizlink.com, which are the ones it has per language. The dashboard and every short link have one address. */
const APP_PAGES: readonly string[] = [
  '/', '/about', '/about-developer', '/account-deletion', '/apps', '/blog', '/compare', '/contact', '/cookie-policy',
  '/data-deletion', '/data-security', '/ecosystem', '/feed', '/privacy-policy', '/sign-in', '/sign-up', '/sitemap', '/terms',
  '/verify-license', '/walkthrough', '/white-label',
];
const APP_SECTIONS: readonly string[] = ['/blog/', '/compare/', '/ecosystem/', '/white-label/'];

/**
 * A link as a reader of one language should follow it. Every link of these docs goes through here (the navbar, the
 * footer, Markdown, `ExternalLink`), so none of them decides this by itself.
 *
 * @param href - the address as written, always the English one
 * @param code - the language of the page the link stands on
 * @returns `https://trizlink.com/es/#pricing` for `https://trizlink.com/#pricing` on a Spanish page once trizlink.com is
 *   in Spanish; any other address as it came
 */
export function inReadersLanguage(href: string, code: string): string {
  if (code === SOURCE || !(APP_COMPLETE as readonly string[]).includes(code) || !href.startsWith(APP_ORIGIN)) return href;
  const url = new URL(href);
  const page = url.pathname.replace(/\/$/, '') || '/';
  const isPublic = APP_PAGES.includes(page) || APP_SECTIONS.some((section) => page.startsWith(section));
  if (url.origin !== APP_ORIGIN || !isPublic) return href;
  return `${APP_ORIGIN}/${code}${page === '/' ? '' : page}${url.search}${url.hash}`;
}
