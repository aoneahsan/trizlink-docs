import routes from '@generated/routes';
import { matchPath } from '@docusaurus/router';

/** What this reads of a generated route. */
interface Route {
  readonly path?: string | readonly string[];
  readonly exact?: boolean;
  readonly strict?: boolean;
  readonly routes?: readonly Route[];
}

/** Whether these routes hold a page at exactly this path. The first one that matches decides, as it does in the router. */
function hasPage(list: readonly Route[], pathname: string): boolean {
  for (const route of list) {
    if (matchPath(pathname, { path: route.path, exact: route.exact, strict: route.strict }) === null) continue;
    return route.routes === undefined ? route.path !== '*' : hasPage(route.routes, pathname);
  }
  return false;
}

/**
 * Whether the site has a page at this path. GitHub Pages answers every other address with `404.html`, and the router
 * then draws "Page Not Found" inside the docs' own route, so only the exact route tells the two apart.
 *
 * @param pathname - a path as the browser has it, `/intro/`, `/intro` or `/intro/index.html`
 * @returns false for an address the site does not have, `/404.html` included
 */
export function isPage(pathname: string): boolean {
  return hasPage(routes, pathname) || hasPage(routes, pathname.replace(/(?:\/index)?\.html$/, '') || '/');
}
