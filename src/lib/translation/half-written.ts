import { existsSync, readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS_DIR = fileURLToPath(new URL('../../../docs', import.meta.url));

/**
 * Where a link between two files leads while a language is half written. Its pages then lie in two folders, its own and
 * the English one, and Docusaurus looks for a link's file in the folder of the page alone: `yarn start --locale <code>`
 * would stop at the first page that is written. A language that is online has every page in its own folder, so there a
 * link without its file stops the build as it always did.
 *
 * @param link.sourceFilePath - the page the link stands on, from the site's root
 * @param link.url - the link as it is written, `../features/widgets.md#shapes`
 * @returns the address of the page it means, in the language that is being shown
 */
export function linkWhileWriting({ sourceFilePath, url }: { readonly sourceFilePath: string; readonly url: string }): string {
  const page = sourceFilePath.replace(/^(?:docs|i18n\/[^/]+\/docusaurus-plugin-content-docs\/current)\//, '');
  const [file = '', part] = url.split('#');
  const name = posix.join(posix.dirname(page), file);
  const english = join(DOCS_DIR, name);
  if (!existsSync(english)) throw new Error(`${sourceFilePath}: the link to ${url} finds no page`);
  const slug = /^slug: *(\S+)/m.exec(readFileSync(english, 'utf8'))?.[1];
  return `${slug ?? `/${name.replace(/(?:\/?index)?\.mdx?$/, '')}`}${part === undefined ? '' : `#${part}`}`;
}
