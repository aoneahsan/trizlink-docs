import { createStorageSlot } from '@docusaurus/theme-common';

import { isPage } from '../../lib/known-page';
import { CHOICE_KEY, prefixOf, withoutLanguage } from '../../lib/languages';

/** The language somebody chose, kept in the browser beside the light or dark choice. */
const choice = createStorageSlot(CHOICE_KEY);

/** Left for the page a choice opens, which says once that the language is saved. A reload of it says nothing. */
const justChosen = createStorageSlot('trizlink-docs.just-chosen', { persistence: 'sessionStorage' });

/** The part of the page being read, as `#id`: the last heading that has come up to the bar. Nothing at the top of a page. */
function partBeingRead(): string {
  const passed = [...document.querySelectorAll('main :is(h2, h3, h4)[id]')].filter((heading) => heading.getBoundingClientRect().top < 120);
  return passed.length === 0 ? '' : `#${passed.at(-1)?.id}`;
}

/**
 * The one way a language is chosen, from the bar and from the footer. It is kept first; then the page opens in it, at the
 * part being read. That page takes this one's place in the browser's history, because it is the same page in other words.
 * An address no page has stands in no language: from there every language leads to its first page.
 *
 * @param code - the language chosen
 * @param current - the language of this page
 * @param pathname - this page's path, as the router has it
 */
export function chooseLanguage(code: string, current: string, pathname: string): void {
  choice.set(code);
  if (code === current) return;
  if (choice.get() === code) justChosen.set(code);
  const page = isPage(pathname) ? `${withoutLanguage(pathname)}${window.location.search}${partBeingRead()}` : '/';
  window.location.replace(`${prefixOf(code)}${page}`);
}

/** Whether a choice has just opened this page, in the language it names. True once. */
export function hasJustChosen(current: string): boolean {
  const code = justChosen.get();
  if (code !== null) justChosen.del();
  return code === current;
}
