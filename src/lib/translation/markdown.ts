import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

/**
 * A page of these docs as the build reads it: the parser is the one Docusaurus uses, reached the way Docusaurus reaches
 * it (its core needs the MDX loader, the loader needs MDX), so nothing is installed for it and the two can't disagree.
 */

/** One piece of a parsed page: a heading, a list, a run of text. Only what the language check looks at. */
export interface Piece {
  readonly type: string;
  readonly children?: readonly Piece[];
  readonly value?: string;
  /** A heading's level. */
  readonly depth?: number;
  readonly ordered?: boolean | null;
  readonly url?: string;
  readonly alt?: string | null;
  readonly lang?: string | null;
  readonly meta?: string | null;
  /** A tag's name, or a note's kind. */
  readonly name?: string | null;
  readonly attributes?: readonly { readonly type?: string; readonly name?: string; readonly value?: unknown }[] | Readonly<Record<string, string>>;
  readonly position?: { readonly start: { readonly line: number } };
}

export interface ParsedPage {
  /** What stands between the two `---` lines. */
  readonly front: Readonly<Record<string, unknown>>;
  readonly body: readonly Piece[];
}

interface Parser {
  use(plugin: unknown): Parser;
  parse(text: string): Piece;
}
interface SiteUtils {
  escapeMarkdownHeadingIds(text: string): string;
  DEFAULT_PARSE_FRONT_MATTER(page: { filePath: string; fileContent: string }): Promise<{ frontMatter: Record<string, unknown> }>;
}

const site = createRequire(import.meta.url);
const core = createRequire(site.resolve('@docusaurus/core/package.json'));
const loader = createRequire(core.resolve('@docusaurus/mdx-loader/package.json'));
const mdx = createRequire(loader.resolve('@mdx-js/mdx'));

const moduleOf = async (from: NodeJS.Require, name: string): Promise<Record<string, unknown>> =>
  (await import(pathToFileURL(from.resolve(name)).href)) as Record<string, unknown>;

/**
 * Makes the function that reads a page.
 *
 * @returns reads one page's text; it throws what Docusaurus would stop the build with, the line in it
 */
export async function pageReader(): Promise<(file: string, text: string) => Promise<ParsedPage>> {
  const { unified } = (await moduleOf(mdx, 'unified')) as { unified: () => Parser };
  const plugins = await Promise.all([
    moduleOf(mdx, 'remark-parse'), moduleOf(mdx, 'remark-mdx'), moduleOf(loader, 'remark-frontmatter'),
    moduleOf(loader, 'remark-directive'), moduleOf(loader, 'remark-gfm'), moduleOf(loader, '@slorber/remark-comment'),
  ]);
  const parser = plugins.reduce((chain, plugin) => chain.use(plugin['default']), unified());
  const utils = core('@docusaurus/utils') as SiteUtils;
  return async (file, text) => {
    const { frontMatter } = await utils.DEFAULT_PARSE_FRONT_MATTER({ filePath: file, fileContent: text });
    return { front: frontMatter, body: parser.parse(utils.escapeMarkdownHeadingIds(text)).children ?? [] };
  };
}
