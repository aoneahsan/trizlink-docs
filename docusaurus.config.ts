import { existsSync, readdirSync } from 'node:fs';
import faqSchema from './src/plugins/faq-schema.ts';
import { fileURLToPath } from 'node:url';
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import discoveryFeed from './src/plugins/discoveryFeed.ts';
import ecosystemPages from './src/plugins/ecosystem-pages.ts';
import { personIn } from './src/data/owner.ts';
import { BLOG_PATH } from './src/data/blog.ts';
import { OTHER_PLATFORMS, platformHref } from './src/data/platforms.ts';
import type site from './src/data/words/site.json';
import type platformFile from './src/data/words/platforms.json';
import type { AnalyticsIds } from './src/lib/analytics-ids.ts';
import { LANGUAGES, ONLINE, prefixOf, SOURCE } from './src/lib/languages.ts';
import { buildLanguage, wordsIn } from './src/lib/words.ts';
import noGlobalHighlighter from './src/plugins/no-global-highlighter.ts';
import reactApart from './src/plugins/react-apart.ts';
import words from './src/plugins/words.ts';
import {lightCode} from './src/plugins/light-code.ts';

/**
 * Whether blog/ holds a post yet. Until it does, the blog stays off: an empty blog page would sit in sitemap.xml with
 * nothing on it, and a Blog link would point at it. The first post added to blog/ turns on the blog, its RSS and Atom
 * feeds, its sitemap entries, its place on /sitemap, /feed and /feed.xml, and the Blog links.
 */
const BLOG_DIR = fileURLToPath(new URL('./blog', import.meta.url));
const HAS_POSTS = existsSync(BLOG_DIR) && readdirSync(BLOG_DIR).some((name) => /\.mdx?$/.test(name));

/**
 * The ids of the three tools that count visits, from the environment of the build that gets deployed (`.env.example`).
 * This repository is public, so none is written here. A tool without its id is off, and nothing of it is loaded; an id
 * in the wrong shape stops the build, so a slip while pasting is never taken for "off".
 */
const ENV_FILE = fileURLToPath(new URL('./.env', import.meta.url));
if (existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);

function idFromEnv(name: string, shape: RegExp): string {
  const id = process.env[name]?.trim() ?? '';
  if (id !== '' && !shape.test(id)) throw new Error(`${name} does not look like an id of that kind; .env.example says what it is.`);
  return id;
}

const analytics: AnalyticsIds = {
  ga4: idFromEnv('GA_MEASUREMENT_ID', /^G-[A-Z0-9]+$/),
  amplitude: idFromEnv('AMPLITUDE_API_KEY', /^[0-9a-f]{32}$/),
  clarity: idFromEnv('CLARITY_PROJECT_ID', /^[a-z0-9]+$/),
};
if (process.env.NODE_ENV === 'production') {
  const state = ([['Google Analytics', analytics.ga4], ['Amplitude', analytics.amplitude], ['Microsoft Clarity', analytics.clarity]] as const)
    .map(([tool, id]) => `${tool} ${id === '' ? 'off' : 'on'}`);
  process.stdout.write(`Visit counting in this build: ${state.join(', ')}\n`);
}

// ---------------------------------------------------------------------------
// Trizlink — Documentation site config
// Maintained by the Trizlink team
// Product: https://trizlink.com
// ---------------------------------------------------------------------------

const SITE_URL = 'https://docs.trizlink.com';
const APP_URL = platformHref('web');
const PLAY_URL = platformHref('android');
/* Docusaurus reads this file again for every language it builds. What the site says about itself (its name, its
   descriptions, its structured data) comes in that language from `words/site.json`; the navbar and the footer are
   written in English here and translated by the theme's own files, `i18n/<code>/docusaurus-theme-classic/`. */
const LANGUAGE = buildLanguage();
const SITE = wordsIn<typeof site>('site', LANGUAGE.code);
const PLATFORM_NAMES = wordsIn<typeof platformFile>('platforms', SOURCE).platforms;
/** The language's own home: `https://docs.trizlink.com`, and `/es` behind it for Spanish. */
const HOME_URL = `${SITE_URL}${prefixOf(LANGUAGE.code)}`;
/* Products speak as a team (owner-approved 2026-10-22): the site-wide JSON-LD names the
   Organization "The Trizlink team" as publisher and author; the owner stays its `founder`. */
const ORG_ID = `${SITE_URL}/#organization`;
const ORG_REF = { '@type': 'Organization', '@id': ORG_ID, name: SITE.team, url: APP_URL };

const config: Config = {
  title: SITE.title,
  /* Slot 4 — the approved product tagline (`src/content/site.ts`), adopted at GATE 4 on
     2026-09-05 so the docs hero says what every other surface says.
     🔴 IT NAMES SOCIAL PUBLISHING, WHICH IS BUILT AND SWITCHED OFF, so the landing page's
     lede qualifies it in the next breath and the limit band names it outright. That is only
     true ON THIS PAGE — which is exactly why the site-wide `description` below no longer
     derives from this string. Owner ruling, same gate: point the site-wide description at
     the honest text instead of amending the approved tagline. */
  tagline: SITE.tagline,
  favicon: 'img/favicon.svg',

  // Production URL — served by GitHub Pages only (custom domain docs.trizlink.com).
  // 🔴 Never Firebase: `DEPLOY.md` and the fleet docs-site rule both say one host.
  url: SITE_URL,
  baseUrl: '/',

  // GitHub metadata (drives OG tags + edit-this-page links + deploy)
  organizationName: 'aoneahsan',
  projectName: 'trizlink-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',
  // The home page carried this banner hidden, with a followed link to docusaurus.io in its script. The site has its own
  // domain and is built with that address, so the fault it warns about cannot happen here.
  baseUrlIssueBanner: false,

  // SEO + AI-citability head tags. JSON-LD payloads (WebSite, Organization,
  // SoftwareApplication) help Google Rich Results, Perplexity, ChatGPT, and
  // Claude extract structured entity data when citing this documentation.
  headTags: [
    { tagName: 'meta', attributes: { name: 'yandex-verification', content: '72e7e442c9337d4c' } },
    // 🔴 NO HARDCODED CANONICAL HERE. A `headTags` entry is emitted on EVERY page, so
    // `href: ${SITE_URL}/` told search engines that every page in this site is a duplicate
    // of the home page — the one instruction that can remove a whole docs site from search
    // while every build stays green. Docusaurus already emits a correct per-page canonical
    // from `url` + `baseUrl`; this entry only ever competed with it. Removed 2026-09-04
    // (found during the TASK-001 re-derivation). Verify in `build/`, never in this file.
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: SITE.feed,
        href: `${HOME_URL}/feed.xml`,
      },
    },
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: SITE.title },
    },
    {
      tagName: 'meta',
      attributes: { name: 'apple-mobile-web-app-title', content: SITE.title },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#2563eb' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE.website.name,
        url: HOME_URL,
        description: SITE.website.description,
        inLanguage: LANGUAGE.code,
        publisher: ORG_REF,
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Trizlink',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Android',
        // 🔴 THE REAL PLAN SET, NOT `price: '0'`. A bare zero-price Offer told every rich-result
        // consumer this product is free; it has a Free tier and two paid ones, and
        // `00-house-rules.md` forbids stating anywhere that there is no paid tier. Figures come
        // from ../trizlink/src/content/plans.ts and must move with it.
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'USD',
          lowPrice: '0',
          highPrice: '9.99',
          offerCount: '3',
          /* Monthly billing, per month. Team is priced by the seat, from three seats (plans.ts → `perSeat`,
             `minSeats`); saying "$8.99" without the unit would be a third of what three seats cost. Corrected
             2026-10-30 (search audit AI-05): these read $6 / $18, the old app's prices. */
          offers: [
            { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
            { '@type': 'Offer', name: 'Pro', price: '9.99', priceCurrency: 'USD',
              priceSpecification: { '@type': 'UnitPriceSpecification', price: '9.99', priceCurrency: 'USD', unitText: 'MONTH' } },
            { '@type': 'Offer', name: 'Team', price: '8.99', priceCurrency: 'USD',
              priceSpecification: { '@type': 'UnitPriceSpecification', price: '8.99', priceCurrency: 'USD', unitText: SITE.app.seat } },
          ],
        },
        url: APP_URL,
        sameAs: PLAY_URL,
        author: ORG_REF,
        description: SITE.app.description,
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE.team,
        url: APP_URL,
        /* Him as his own profile record names him (`src/data/owner.ts`), the node trizlink.com uses too. */
        founder: personIn(SITE.jobTitle),
      }),
    },
  ],

  // Which languages are ready is decided in src/lib/languages.ts and nowhere else. The rows of the others are here for
  // `docusaurus start --locale <code>`, which shows a language while it is being written.
  i18n: {
    defaultLocale: SOURCE,
    locales: ONLINE.map(({ code }) => code),
    localeConfigs: Object.fromEntries(LANGUAGES.map(({ code, name, dir }) => [code, { label: name, direction: dir, htmlLang: code, calendar: 'gregory', path: code }])),
  },

  // What the docs count, and when each tool starts: src/clientModules/analytics.ts.
  customFields: { analytics },
  clientModules: ['./src/clientModules/quietPrefetch.ts', './src/clientModules/layOutInTurns.ts', './src/clientModules/analytics.ts'],

  // Every page is `<route>/index.html`: GitHub Pages then 301s `/x` to `/x/`. With `false` it served `x.html` and
  // 404ed every slashed link (trizlink-docs#1, SA-P26).
  trailingSlash: true,

  markdown: {
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal files docs/MANUAL-TASKS.md and docs/DONE-TASKS.md.
          // Keep the paths (the global rules fix them) but never publish them —
          // this repo is public.
          // 🔴 EVERY fixed-path internal file added to docs/ must be listed here.
          // DONE-TASKS.md was created on 2026-09-04 and shipped as a public page
          // (build/DONE-TASKS.html, and one entry in sitemap.xml) until it was
          // caught by grepping the BUILD OUTPUT rather than reading this list.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'DONE-TASKS.md',
            'PACKAGES.md',
            // Internal feature plans are task records, not public documentation.
            'features/**/00-*.md',
            // docs/search-consoles/ is the fleet's fixed-path record of search-console work, never a page.
            'search-consoles/**',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/trizlink-docs/edit/main/',
          // "Edit this page" on a translated page opens the translation.
          editLocalizedFiles: true,
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: HAS_POSTS && {
          path: 'blog',
          routeBasePath: BLOG_PATH.slice(1),
          blogTitle: SITE.blog.title,
          blogDescription: SITE.blog.description,
          blogSidebarTitle: SITE.blog.recent,
          blogSidebarCount: 10,
          postsPerPage: 10,
          showReadingTime: false,
          // A post's last update comes from git, like a doc's: shown under the post, and its sitemap lastmod.
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          // Every author and tag is defined once, in blog/authors.yml (and blog/tags.yml when a post uses one).
          onInlineAuthors: 'throw',
          onInlineTags: 'throw',
          onUntruncatedBlogPosts: 'throw',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: SITE.blog.title,
            description: SITE.blog.description,
            copyright: SITE.blog.credit,
            language: LANGUAGE.code === SOURCE ? LANGUAGE.tag : LANGUAGE.code,
          },
        },
        theme: { customCss: './src/css/custom.css' },
        /* No changefreq or priority (search audit 2026-10-30): Google ignores both, and a constant one on every URL
           says nothing true. lastmod stays, from git, the day the page's words changed. */
        sitemap: {
          changefreq: null,
          priority: null,
          lastmod: 'date',
          // The blog's tag, author, archive and later list pages only repeat its posts; each post is listed once.
          // Slashed forms too: under `trailingSlash: true` routes end in `/`.
          ignorePatterns: ['/blog/tags/**', '/blog/authors/**', '/blog/archive', '/blog/archive/', '/blog/page/**'],
          // The blog's own page has no git date: it takes the newest date among the posts it lists.
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
            const items = await defaultCreateSitemapItems(params);
            const blogUrl = `${SITE_URL}${BLOG_PATH}`;
            const newest = items
              .filter((item) => item.url.startsWith(`${blogUrl}/`) && item.lastmod)
              .map((item) => item.lastmod as string)
              .sort()
              .at(-1);
            /* A generated index has no date in git: it changes when a page it lists does. */
            for (const index of [`${SITE_URL}/features/`, `${SITE_URL}/account/`]) {
              const page = items.find((item) => item.url === index);
              if (page) page.lastmod = items.filter((item) => item.url.startsWith(index) && item.lastmod).map((item) => item.lastmod as string).sort().at(-1);
            }
            const isBlogIndex = (url: string): boolean => url === blogUrl || url === `${blogUrl}/`;
            return items.map((item) => (isBlogIndex(item.url) && !item.lastmod && newest ? { ...item, lastmod: newest } : item));
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    reactApart,
    noGlobalHighlighter,
    words,
    [discoveryFeed, { description: SITE.description, sections: SITE.sections }],
    // FAQPage JSON-LD read off the built FAQ pages, so the markup is the page (trizlink-docs#1, SA-P30).
    faqSchema,
    // /ecosystem/<product>/: one page per product from Zaions, from src/data/ecosystem-pages (2026-12-22).
    ecosystemPages,
  ],

  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      /* 🔴 THE SITE-WIDE DEFAULT, AND IT DELIBERATELY DOES NOT DERIVE FROM `tagline`.
         Docusaurus reuses the tagline as a default description on every page that does not
         set its own — 22 of them — and the tagline names social publishing, which is built
         and switched off. On the landing page a lede qualifies it one paragraph later; on
         those 22 nothing does, and an unqualified claim in a search result is read by people
         who never reach the page that would have corrected them. Owner ruling 2026-09-05:
         repoint the description rather than amend an approved string. This is slot 2's text,
         which was written to be true on its own. */
      { name: 'description', content: SITE.description },
      { name: 'keywords', content: SITE.keywords },
      { name: 'author', content: SITE.team },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE.title },
      { property: 'og:locale', content: LANGUAGE.og },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: SITE.team },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: { hideable: true, autoCollapseCategories: true },
    },
    navbar: {
      title: 'Trizlink',
      logo: {
        alt: 'Trizlink logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        { type: 'docSidebar', sidebarId: 'mainSidebar', position: 'left', label: 'Docs' },
        { to: '/getting-started/quick-start', label: 'Quick Start', position: 'left' },
        ...(HAS_POSTS ? [{ to: BLOG_PATH, label: 'Blog', position: 'left' as const }] : []),
        {
          type: 'dropdown',
          label: 'Get Trizlink',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: PLATFORM_NAMES[platform.id].name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        { href: 'https://github.com/aoneahsan/trizlink-docs', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get Trizlink',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: PLATFORM_NAMES[platform.id].name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/intro' },
            { label: 'Create your account', to: '/getting-started/create-account' },
            { label: 'Quick Start', to: '/getting-started/quick-start' },
            { label: 'FAQ', to: '/guides/faq' },
            ...(HAS_POSTS ? [{ label: 'Blog', to: BLOG_PATH }] : []),
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'Feed', to: '/feed' },
          ],
        },
        {
          title: 'Product',
          items: [
            { label: 'Privacy policy', href: `${APP_URL}/privacy-policy` },
            { label: 'Docs source', href: 'https://github.com/aoneahsan/trizlink-docs' },
          ],
        },
        {
          title: 'The Trizlink team',
          items: [
            { label: 'About the team', to: '/about/about-the-author' },
            { label: 'About the developer', to: '/about-developer' },
            { label: 'More from Zaions', to: '/ecosystem' },
            { label: 'Contact', href: `${APP_URL}/contact` },
            { label: 'support@trizlink.com', href: 'mailto:support@trizlink.com' },
          ],
        },
      ],
      /* The fleet's footer credit (owner, 2026-11-25), as trizlink.com prints it: the product, then who makes it;
         the copyright stays the product's own. */
      copyright: `<span>Trizlink — developed with love by the Zaions team</span><br />© ${new Date().getFullYear()} Trizlink`,
    },
    prism: {
      theme: lightCode,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'jsx', 'yaml', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
