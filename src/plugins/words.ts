import { readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';

import type { LoadContext, Plugin } from '@docusaurus/types';

import { withDirections } from '../lib/direction.ts';
import { languageOf, SOURCE } from '../lib/languages.ts';
import { WORD_FILES, wordsIn } from '../lib/words.ts';

/**
 * `@words/<name>.json` for the pages: the words of `src/data/words` in the language being built. The English files are
 * what TypeScript sees under that name (`tsconfig.json`), so a page that asks for a word nobody wrote does not compile.
 *
 * A language's folder is a copy of the site, and Docusaurus puts everything from `static/` in it. What an address has
 * once (`CNAME`, `robots.txt`, `llms.txt` and the other files at the top) is taken out again; the pictures stay.
 */
export default function words(context: LoadContext): Plugin {
  const code = context.i18n.currentLocale;
  /* The texts of `code.json` Docusaurus reads itself. It shows them to the plugins before it writes them out for the pages. */
  if (languageOf(code).dir === 'rtl') {
    for (const [id, text] of Object.entries(context.codeTranslations)) context.codeTranslations[id] = withDirections(text);
  }
  return {
    name: 'words',
    getPathsToWatch() {
      return [join(context.siteDir, 'src/data/words/*.json'), join(context.siteDir, 'i18n', code, 'words/*.json')];
    },
    async contentLoaded({ actions }) {
      for (const name of WORD_FILES) await actions.createData(`${name}.json`, JSON.stringify(wordsIn(name, code)));
    },
    configureWebpack() {
      return { resolve: { alias: { '@words': join(context.generatedFilesDir, 'words', 'default') } } };
    },
    async postBuild({ outDir }) {
      if (code === SOURCE) return;
      for (const entry of await readdir(join(context.siteDir, 'static'), { withFileTypes: true })) {
        if (entry.isFile()) await rm(join(outDir, entry.name), { force: true });
      }
    },
  };
}
