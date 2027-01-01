import type { MarkdownConfig } from '@docusaurus/types';

import { WORDS_ON_TOP } from './doc-pages.ts';

/**
 * Two things that go wrong by themselves in a line written from the right, and the marks that put them right. Nobody
 * sees the marks, and no translator writes one: the build sets them in every text of Arabic and Urdu.
 *
 * - A path or a file's ending in the middle of a sentence, `/feed.xml` or `.deb`: its first sign would stand behind it.
 * - A comma between two words in Latin letters, as in a list of products: it would stand on the wrong side of the word
 *   before it, and the list would run against the sentence.
 *
 * Code between backticks needs none. The stylesheet keeps it in its own direction (`src/css/custom.css`).
 */
const STAYS_LEFT = '\u200E';
const STAYS_RIGHT = '\u200F';

/** A text of a language written from the right, with its marks. */
export const withDirections = (text: string): string => text
  .replace(/(?<![\p{L}\p{N}:/.<])[/.](?=\p{Script=Latin})/gu, `${STAYS_LEFT}$&`)
  .replace(/،(?=\s*(?:$|[\p{Script=Latin}\p{N}{<]))/gu, `$&${STAYS_RIGHT}`);

interface MarkdownNode {
  readonly type: string;
  value?: string;
  readonly children?: readonly MarkdownNode[];
}

/** The same for the sentences of a Markdown page, as a remark plugin. Code is no text to remark, so it stays as it is. */
export function directionsInMarkdown(): (node: MarkdownNode) => void {
  return function visit(node) {
    if (node.type === 'text' && node.value !== undefined) node.value = withDirections(node.value);
    node.children?.forEach(visit);
  };
}

/** And for a page's title and description, which also stand in the sidebar, in lists and in search results. */
export const directionsOnTop: MarkdownConfig['parseFrontMatter'] = async ({ defaultParseFrontMatter, ...page }) => {
  const { frontMatter, content } = await defaultParseFrontMatter(page);
  const marked = Object.entries(frontMatter).map(([name, value]) => [name, WORDS_ON_TOP.includes(name) && typeof value === 'string' ? withDirections(value) : value]);
  return { frontMatter: Object.fromEntries(marked) as typeof frontMatter, content };
};
