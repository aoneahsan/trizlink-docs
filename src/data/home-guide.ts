import words from '@words/home-guide.json';

/**
 * The docs home's added sections (2026-12-22, owner request in projects-finalization-record#4): setting up, the first
 * task, how the pieces fit, where things are, building on Trizlink, a troubleshooting map and a glossary.
 *
 * 🔴 WRITTEN FOR SOMEONE USING THE PRODUCT, not a copy of trizlink.com's home. Every statement comes from the feature
 * page it links to, and those pages are derived from `../trizlink/src`. The landing slots above these sections are
 * GATE-4 approved (2026-09-05) and are not touched here.
 *
 * The words stand in `src/data/words/home-guide.json`, each under its id, and every other language has the same file.
 * Here stands what is no word and holds in all of them: which page an item leads to, and its place in the app.
 */

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.trizlink.app';

/** Where an item leads. */
interface Place {
  /** A docs path (`/features/…`) or an absolute URL. */
  readonly to?: string;
  /** A signed-in app path shown as code, never linked: a crawler following it would meet the sign-in wall. */
  readonly where?: string;
}

/** A step, a topic or a map entry: a title, its text, and where to read more. */
export interface HomeItem extends Place {
  readonly id: string;
  readonly title: string;
  readonly body: string;
}

/** One section: its heading, the paragraph under it when it has one, and its items in page order. */
export interface HomeSection {
  readonly title: string;
  readonly lede?: string;
  readonly items: readonly HomeItem[];
}

/** A section's words with the place each of its items has; the order is the order of the words. */
function section<Id extends string>(
  written: { readonly title: string; readonly lede?: string; readonly items: Readonly<Record<Id, { readonly title: string; readonly body: string }>> },
  places: Readonly<Record<Id, Place>>,
): HomeSection {
  const ids = Object.keys(written.items) as Id[];
  return { title: written.title, lede: written.lede, items: ids.map((id) => ({ id, ...written.items[id], ...places[id] })) };
}

export const SETUP = section(words.setup, {
  'sign-in': { to: '/getting-started/create-account' },
  workspace: { to: '/features/workspaces-and-teams' },
  people: { to: '/features/workspaces-and-teams' },
  'two-step': { to: '/developers/two-step-sign-in' },
  'utm-template': { to: '/features/tracking-and-utm' },
  android: { to: PLAY_URL },
});

export const FIRST_TASK = section(words.firstTask, {
  destination: { to: '/features/short-links' },
  code: { to: '/features/short-links' },
  'error-correction': { to: '/features/qr-codes' },
  scans: { to: '/features/qr-codes' },
  test: { to: '/features/short-links' },
  'first-row': { to: '/features/analytics' },
});

/* The ids of this section and of BUILDING, DATA and PRINTED are also the ends of their headings' addresses
   (`/#concept-account-workspace-team`), in every language. Other pages link to them, so an id stays once it is out. */
export const CONCEPTS = section(words.concepts, {
  'account-workspace-team': { to: '/features/workspaces-and-teams' },
  'short-codes-and-slugs-share-one-set-of-names': { to: '/features/link-in-bio' },
  'folders-labels-and-collections': { to: '/features/link-organization' },
  'tracked-clicks-and-refused-visits': { to: '/features/analytics' },
  'why-a-redirect-is-never-cached': { to: '/features/short-links' },
  'what-the-browser-is-not-trusted-with': { to: '/features/workspaces-and-teams' },
  'ai-levels-and-your-own-key': { to: '/features/ai-levels-and-voice' },
});

export const APP_MAP = section(words.appMap, {
  links: { where: '/dashboard/links' },
  bio: { where: '/dashboard/bio' },
  analytics: { where: '/dashboard/analytics' },
  social: { where: '/dashboard/social' },
  developers: { where: '/dashboard/settings/other-apps' },
  workspaces: { where: '/dashboard/workspaces' },
  settings: { where: '/dashboard/settings' },
  background: { where: '/dashboard/jobs' },
  referrals: { where: '/dashboard/referrals' },
});

export const BUILDING = section(words.building, {
  'an-access-key-and-the-api': { to: '/developers/access-keys' },
  'an-ai-assistant-over-mcp': { to: '/developers/assistants' },
  webhooks: { to: '/developers/webhooks' },
  'a-calendar-feed': { to: '/developers/calendar-feeds' },
});

export const BUILDING_LIMITS: string = words.building.limits;

export const TROUBLE = section(words.trouble, {
  'empty-analytics': { to: '/features/analytics' },
  'numbers-stopped': { to: '/features/analytics' },
  direct: { to: '/features/analytics' },
  'range-refused': { to: '/features/analytics' },
  'name-refused': { to: '/features/link-in-bio' },
  'opens-nothing': { to: '/features/workspaces-and-teams' },
  'expiry-page': { to: '/features/short-links' },
  'taken-down': { to: '/guides/faq#taken-down' },
  'no-answer': { to: '/guides/faq#no-answer' },
  'post-not-sent': { to: '/features/social-media' },
  'own-domain': { to: '/features/custom-domains' },
  'missing-address': { to: '/features/link-in-bio#inbox' },
  'audit-log': { to: '/features/workspaces-and-teams' },
  invitation: { to: '/features/workspaces-and-teams#inviting' },
  'ai-resting': { to: '/features/ai-levels-and-voice' },
  'import-row': { to: '/features/link-organization' },
  'which-account': { to: '/getting-started/create-account' },
  'webhook-rejected': { to: '/developers/webhooks' },
});

export const GLOSSARY = section(words.glossary, {
  account: {}, workspace: {}, role: {}, capability: {}, team: {}, seat: {}, 'short-code': {}, destination: {}, slug: {}, layout: {},
  block: {}, 'folder-label-collection': {}, 'utm-template': {}, pixel: {}, 'tracked-click': {}, outcome: {}, variant: {}, widget: {},
  'access-key': {}, 'ai-level': {},
});

export const MOVING = section(words.moving, {
  export: { to: '/compare' },
  columns: { to: '/features/link-organization' },
  codes: { to: '/features/link-organization' },
  printed: { to: '/features/qr-codes' },
});

export const DATA = section(words.data, {
  'links-as-a-csv-any-time': { to: '/features/link-organization' },
  'everything-on-the-account': { to: '/about/privacy-and-data' },
  'no-visitor-ip-addresses-to-hand-over': { to: '/features/analytics' },
  'deletion-is-scheduled-with-30-days-to-change-your-mind': { to: '/getting-started/create-account' },
});

export const PRINTED = section(words.printed, {
  'change-the-destination-never-the-link': { to: '/features/short-links' },
  'end-a-campaign-with-an-expiry-message': { to: '/features/short-links' },
  'do-not-delete-a-link-that-is-still-on-paper': { to: '/features/qr-codes' },
});
