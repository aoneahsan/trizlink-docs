import siteConfig from '@generated/docusaurus.config';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import type { ClientModule } from '@docusaurus/types';

import { OWN_PRODUCT_ID, PRODUCTS, productPlatforms } from '../data/ecosystem';
import { PLATFORMS } from '../data/platforms';
import { analyticsIds, isCounting } from '../lib/analytics-ids';
import { isPage } from '../lib/known-page';
import { inReadersLanguage, withoutLanguage } from '../lib/languages';

/**
 * What these docs count, and the only file that talks to an analytics tool.
 *
 * - A tool whose id the build was not given is off: no script, no queue, no request (`docusaurus.config.ts`,
 *   `.env.example`).
 * - Nothing loads with the page. Every script waits until the page has loaded and gone quiet; Google Analytics and
 *   Clarity also wait for the reader's first wheel turn, tap, click or key press. trizlink.com loads the three the same way.
 * - Facts only: which page, and which of our own links was pressed. Never the address after `?` or `#`, never the text
 *   of a mistyped address, never anything typed.
 *
 * What is written here is what `docs/about/privacy-and-data.md` tells the reader. Change both together.
 */

/** The names trizlink.com uses for the same three things, so that one report can hold both sites. */
type EventName = 'page_viewed' | 'platform_link_click' | 'ecosystem_visit';
type Facts = Readonly<Record<string, string>>;

/** A queue the tool's own script drains when it arrives. */
type Queue = ((...args: unknown[]) => void) & { q?: IArguments[] };

interface Vendors {
  dataLayer?: IArguments[];
  clarity?: Queue;
  amplitude?: {
    init(key: string, options: object): { promise: Promise<void> };
    track(name: string, facts: Facts): void;
  };
}

/* The analytics SDK itself, pinned to the version trizlink.com loads. `/script/<key>.js` is another thing: Amplitude's
   experiment tag, which hides the page while it decides. */
const AMPLITUDE_SDK = 'https://cdn.amplitude.com/libs/analytics-browser-2.42.4-min.js.gz';

/* Never `scroll`: a link to a section scrolls the page with nobody there. */
const FIRST_USE = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

const ids = analyticsIds(siteConfig.customFields);
const vendors = (): Vendors => window as unknown as Vendors;

let google: Queue | undefined;
let amplitudeReady = false;
const waiting: [EventName, Facts][] = [];

/** Adds a tool's script once the page has loaded and the browser has a moment. A blocked one changes nothing. */
function loadScript(src: string, onReady?: () => void): void {
  const add = (): void => {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    if (onReady !== undefined) script.addEventListener('load', onReady);
    document.head.append(script);
  };
  const whenQuiet = (): void => {
    if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(add, { timeout: 2000 });
    else window.setTimeout(add, 0);
  };
  if (document.readyState === 'complete') whenQuiet();
  else window.addEventListener('load', whenQuiet, { once: true });
}

/** Runs `work` once, on the reader's first wheel turn, tap, click or key press. */
function onFirstUse(work: () => void): void {
  const run = (): void => {
    for (const name of FIRST_USE) window.removeEventListener(name, run, true);
    work();
  };
  for (const name of FIRST_USE) window.addEventListener(name, run, { capture: true, passive: true });
}

/* gtag.js acts on `arguments` objects and walks past a plain array in silence, so this must stay `arguments`. */
function startGoogle(id: string): void {
  const layer = (vendors().dataLayer ??= []);
  google = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  };
  google('js', new Date());
  google('config', id, { send_page_view: false });
  onFirstUse(() => { loadScript(`https://www.googletagmanager.com/gtag/js?id=${id}`); });
}

/* Nothing is sent on Amplitude's own account: no page or click it picks by itself, no settings fetched from its
   dashboard that could switch that on, no IP address kept with an event. */
function startAmplitude(key: string): void {
  loadScript(AMPLITUDE_SDK, () => {
    const sdk = vendors().amplitude;
    if (sdk === undefined) return;
    const options = { autocapture: false, remoteConfig: { fetchRemoteConfig: false }, enableDiagnostics: false, trackingOptions: { ipAddress: false }, logLevel: 0 };
    void sdk.init(key, options).promise.then(() => {
      amplitudeReady = true;
      for (const [name, facts] of waiting.splice(0)) sdk.track(name, facts);
    });
  });
}

/* Clarity records the page as it was used, its address included, so it stays off on an address the site does not have. */
function startClarity(id: string): void {
  if (!isPage(window.location.pathname)) return;
  const queue: Queue = function clarity() {
    // eslint-disable-next-line prefer-rest-params
    (queue.q ??= []).push(arguments);
  };
  vendors().clarity = queue;
  queue('set', 'site', 'docs');
  onFirstUse(() => { loadScript(`https://www.clarity.ms/tag/${id}`); });
}

/** One event, to every tool that is on. Google builds its page reports from its own `page_view`, so that is its name there. */
function track(name: EventName, facts: Facts): void {
  const sent = { ...facts, site: 'docs' };
  google?.('event', name === 'page_viewed' ? 'page_view' : name, sent);
  if (amplitudeReady) vendors().amplitude?.track(name, sent);
  else if (ids.amplitude !== '') waiting.push([name, sent]);
  vendors().clarity?.('event', name);
}

/** The page's own path; every address the site does not have is `/404.html`, whatever was typed. */
const pathOf = (pathname: string): string => (isPage(pathname) ? pathname : '/404.html');

/** Where the reader came from, without anything after `?` or `#`. */
function cameFrom(): string {
  try {
    const { origin, pathname } = new URL(document.referrer);
    return origin === window.location.origin ? origin + pathOf(pathname) : origin + pathname;
  } catch {
    return '';
  }
}

/** Where on the page a link was pressed, in trizlink.com's words for the same places. */
function placeOf(link: Element): string {
  if (link.closest('.navbar-sidebar') !== null) return 'phone-menu';
  if (link.closest('.navbar') !== null) return 'header';
  if (link.closest('footer') !== null) return 'footer';
  if (link.closest('.hero') !== null) return 'hero';
  return withoutLanguage(window.location.pathname).startsWith('/apps') ? 'apps-page' : 'page';
}

/** Which list or page a link to another product was pressed on. */
function surfaceOf(link: Element): string {
  if (link.closest('#more-from-zaions') !== null) return 'band';
  if (/^\/ecosystem\/[^/]/.test(withoutLanguage(window.location.pathname))) return 'detail';
  const view = new URLSearchParams(window.location.search).get('view');
  return view === 'list' || view === 'table' ? view : 'grid';
}

/** Counts a press on a link to one of Trizlink's own apps, or to another product from Zaions. */
function onPress(event: MouseEvent): void {
  const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
  const href = link?.getAttribute('href');
  if (link === null || href === null || href === undefined) return;
  const language = document.documentElement.lang;
  const platform = PLATFORMS.find((candidate) => inReadersLanguage(candidate.href, language) === href);
  if (platform !== undefined) track('platform_link_click', { surface: platform.id, location: placeOf(link) });
  const product = PRODUCTS.find((candidate) => productPlatforms(candidate).some(([, address]) => address === href));
  if (product !== undefined) track('ecosystem_visit', { from: OWN_PRODUCT_ID, to: product.id, surface: surfaceOf(link) });
}

let started = false;
function start(): void {
  if (started) return;
  started = true;
  if (ids.ga4 !== '') startGoogle(ids.ga4);
  if (ids.amplitude !== '') startAmplitude(ids.amplitude);
  if (ids.clarity !== '') startClarity(ids.clarity);
  document.addEventListener('click', onPress);
}

/** Docusaurus calls this on the first page and on every page after it. A new `?view=` or `#` is not a new page. */
export const onRouteDidUpdate: ClientModule['onRouteDidUpdate'] = ({ location, previousLocation }) => {
  if (!ExecutionEnvironment.canUseDOM || !isCounting(ids)) return;
  if (previousLocation !== null && previousLocation.pathname === location.pathname) return;
  const { origin } = window.location;
  const path = pathOf(location.pathname);
  const from = previousLocation === null ? cameFrom() : origin + pathOf(previousLocation.pathname);
  // One tick later the tab has the new page's title, which Google Analytics reads by itself.
  window.setTimeout(() => {
    start();
    google?.('set', { page_location: origin + path, page_referrer: from });
    track('page_viewed', { path });
  });
};
