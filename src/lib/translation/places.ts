/**
 * Where a language keeps its files under `i18n/<code>/`, by the English folder each of them is written from. The texts
 * that stand in a page's code have no English file of their own: Docusaurus lays them out in `code.json`.
 */
export const PLACES = {
  docs: 'docusaurus-plugin-content-docs/current',
  blog: 'docusaurus-plugin-content-blog',
  'src/data/words': 'words',
  'src/data/ecosystem-pages/en': 'words/ecosystem',
} as const;

/**
 * The file a language has for an English one.
 *
 * @param english - the English file, from the site's root
 * @param code - the language
 * @returns its file, from the site's root; nothing for a file that is not translated as a whole
 */
export function translationOf(english: string, code: string): string | undefined {
  const place = Object.entries(PLACES).find(([folder]) => english.startsWith(`${folder}/`));
  return place && `i18n/${code}/${place[1]}${english.slice(place[0].length)}`;
}
