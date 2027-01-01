import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

import type { HtmlTagObject, LoadContext, Plugin } from '@docusaurus/types';

import { LANGUAGES, type LanguageCode } from '../lib/languages.ts';

/** What the letters of a language need and the docs' own stylesheets, made for Latin ones, don't give them. */
interface Letters {
  /** Their face: its package, its name, and what its files call these letters. */
  readonly pack: string;
  readonly family: string;
  readonly subset: string;
  /** The machine's own faces for them, until that one has come. */
  readonly meanwhile: string;
  /** The height of a line of text and of a heading's, in sizes of their letters. */
  readonly line: number;
  readonly heading: number;
  /** The size of the text in percent of what the reader's browser is set to. Small letters with marks need more. */
  readonly size: number;
  /** The smallest label, in `rem`. Whatever a stylesheet sets smaller is raised to it. */
  readonly least: number;
  /** Thousands of letters in more than a hundred files, of which a page needs half a megabyte and more. */
  readonly isLarge?: true;
  readonly also: string;
}

/**
 * The English label of a button or of a link in the footer fits a phone on one line. In another language it can be longer
 * than the phone is wide, and may take two. In a table it stays on one, or its column would be given less room than there is.
 */
const LABELS = 'html[lang] .button:not(td *){white-space:normal}html[lang] .footer__link-item{max-width:100%}';

const HEADING = ':is(h1,h2,h3,h4,h5,h6)';
/** None of these scripts has slanted letters. What English slants is a little heavier here. */
const UPRIGHT = 'html[lang] :not(pre *){font-style:normal!important}html[lang] em{font-weight:600}';
/** Chinese and Japanese break between any two letters, but never before a closing sign or a small kana. */
const STRICT = 'html[lang]{line-break:strict}';
/** A space between the letters would tear the line they hang on or are joined by. */
const JOINED = 'html[lang] *{letter-spacing:0!important}';
/** Labels that wrap, as in the sidebar, are set closer than these letters allow. */
const ROOM = 'html[lang] .menu__link{line-height:1.5}';
/** Nastaliq hangs each word from above its line, so every line gets that room and not the paragraphs alone. */
const HANGING = `html[lang] body :not(:is(pre,${HEADING}),:is(pre,${HEADING}) *){line-height:inherit!important}`;

/** The languages in Latin or Cyrillic letters need none of this. */
const LETTERS: Partial<Record<LanguageCode, Letters>> = {
  'zh-Hans': { pack: 'noto-sans-sc', family: 'Noto Sans SC Variable', subset: 'chinese-simplified', meanwhile: "'PingFang SC','Microsoft YaHei'", line: 1.7, heading: 1.35, size: 100, least: 0.8, isLarge: true, also: STRICT },
  ja: { pack: 'noto-sans-jp', family: 'Noto Sans JP Variable', subset: 'japanese', meanwhile: "'Hiragino Sans','Yu Gothic UI',Meiryo", line: 1.7, heading: 1.35, size: 100, least: 0.8, isLarge: true, also: STRICT },
  hi: { pack: 'noto-sans-devanagari', family: 'Noto Sans Devanagari Variable', subset: 'devanagari', meanwhile: "'Kohinoor Devanagari','Nirmala UI'", line: 1.7, heading: 1.4, size: 106.25, least: 0.85, also: JOINED + ROOM },
  ar: { pack: 'noto-sans-arabic', family: 'Noto Sans Arabic Variable', subset: 'arabic', meanwhile: "'Segoe UI',Tahoma", line: 1.75, heading: 1.45, size: 106.25, least: 0.85, also: JOINED + ROOM },
  ur: { pack: 'noto-nastaliq-urdu', family: 'Noto Nastaliq Urdu Variable', subset: 'arabic', meanwhile: "'Urdu Typesetting'", line: 2.1, heading: 1.9, size: 112.5, least: 0.85, also: JOINED + HANGING },
};

/** In the head of each page, so that the page has its sizes and its room before the letters come. */
const styleOf = ({ family, meanwhile, line, heading, size, least, also }: Letters): string =>
  `html[lang]{--ifm-font-family-base:'${family}',system-ui,${meanwhile},sans-serif;--ifm-font-family-monospace:SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono','${family}',monospace;--ifm-line-height-base:${line};--ifm-heading-line-height:${heading};font-size:${size}%}html[lang] ${HEADING}{line-height:${heading}!important}html[lang] .theme-doc-breadcrumbs{--ifm-breadcrumb-size-multiplier:${least}}${UPRIGHT}${also}${LABELS}`;

/**
 * How a page comes by the letters. It is painted in a face of the reader's machine and doesn't wait for them. A large face is
 * asked for once the page is up, and not at all where somebody saves data or has a slow line, as on trizlink.com: the
 * machine's own has every letter too.
 */
const lettersOf = (href: string, isLarge = false): HtmlTagObject[] => isLarge
  ? [{ tagName: 'script', innerHTML: `(function(){var c=navigator.connection||{};if(c.saveData||/^(slow-)?[23]g$/.test(c.effectiveType))return;
addEventListener('load',function(){var l=document.createElement('link');l.rel='stylesheet';l.href='${href}';document.head.appendChild(l)})})()` }]
  : [
    { tagName: 'link', attributes: { rel: 'stylesheet', href, media: 'print', onload: "this.media='all'" } },
    { tagName: 'noscript', innerHTML: `<link rel="stylesheet" href="${href}">` },
  ];

/** Raises every size a stylesheet sets in `rem` below the smallest label. */
const raiseSmall = (least: number): object => ({
  postcssPlugin: 'typesetting',
  Declaration: {
    'font-size': (declaration: { value: string }) => {
      const [, rem] = /^(\d*\.\d+)rem$/.exec(declaration.value) ?? [];
      if (rem !== undefined && Number(rem) < least) declaration.value = `${least}rem`;
    },
  },
});

/** Every character a language's pages and texts are written with: what its pages show, and what only a script shows. */
async function charactersIn(folders: readonly (readonly [folder: string, ending: string])[]): Promise<readonly number[]> {
  const found = new Set<string>();
  for (const [folder, ending] of folders) {
    for (const file of await readdir(folder, { recursive: true })) {
      if (file.endsWith(ending)) for (const letter of await readFile(join(folder, file), 'utf8')) found.add(letter);
    }
  }
  return [...found, ...LANGUAGES.map(({ name }) => name).join('')].map((letter) => letter.codePointAt(0) ?? 0);
}

/** Latin letters, digits and signs end below this. They stay in the face every page of the docs has. */
const FIRST = 0x300;

/** `U+20-22, U+4E00` as pairs of first and last character, without what lies below `FIRST`. */
function rangesOf(text: string): readonly (readonly [number, number])[] {
  return text.split(',').flatMap((range) => {
    const [first = '', last = first] = range.trim().slice(2).split('-');
    const pair = [Math.max(FIRST, parseInt(first, 16)), parseInt(last, 16)] as const;
    return pair[1] < FIRST ? [] : [pair];
  });
}

const hex = (n: number): string => n.toString(16).toUpperCase();

/**
 * The faces of one package that hold a language's letters, as CSS and as the files it names. A face is a slice of some
 * hundred letters, and a browser only asks for the slices a page has letters of. A slice no page here needs is left out,
 * and so are the package's faces for other scripts and for rare signs, one of which weighs more than all the rest.
 */
function slices(css: string, { pack, subset }: Letters, used: readonly number[]): { readonly css: string; readonly files: readonly string[] } {
  const files: string[] = [];
  const rules = (css.match(/@font-face \{[^}]+\}/g) ?? []).flatMap((rule) => {
    const file = /url\(\.\/files\/([^)]+)\)/.exec(rule)?.[1] ?? '';
    const ranges = rangesOf(/unicode-range: ([^;]+)/.exec(rule)?.[1] ?? '');
    const isOurs = file.startsWith(`${pack}-${subset}-wght-normal`) && used.some((letter) => ranges.some(([first, last]) => letter >= first && letter <= last));
    if (!isOurs) return [];
    files.push(file);
    return [rule.replace('./files/', '').replace(/unicode-range: [^;]+/, `unicode-range: ${ranges.map(([first, last]) => `U+${hex(first)}${first === last ? '' : `-${hex(last)}`}`).join(',')}`).replace(/\s*\n\s*/g, '')];
  });
  return { css: `${rules.join('\n')}\n`, files };
}

/**
 * How the pages of another language are set where English needs nothing: with room for longer labels, and where its letters
 * aren't Latin or Cyrillic, in its own face, from this site, at the size and with the room between lines it is read at. The
 * configuration adds this to every build but the English one, so no English page knows of it.
 */
export default function typesetting({ siteDir, localizationDir, baseUrl, i18n: { currentLocale } }: LoadContext): Plugin {
  const letters = LETTERS[currentLocale as LanguageCode];
  if (letters === undefined) return { name: 'typesetting', injectHtmlTags: () => ({ headTags: [{ tagName: 'style', innerHTML: LABELS }] }) };
  const { resolve } = createRequire(join(siteDir, 'package.json'));
  const packFolder = dirname(resolve(`@fontsource-variable/${letters.pack}/package.json`));
  const folder = `assets/fonts/${letters.pack}`;
  const href = `${baseUrl}${folder}/letters.css`;
  return {
    name: 'typesetting',
    configurePostCss: (options) => ({ ...options, plugins: [...options.plugins, raiseSmall(letters.least)] }),
    injectHtmlTags: () => ({
      headTags: [
        { tagName: 'style', innerHTML: styleOf(letters) },
        // The files are written at the end of a build, so `yarn start` has none.
        ...(process.env.NODE_ENV === 'production' ? lettersOf(href, letters.isLarge) : []),
      ],
    }),
    async postBuild({ outDir }) {
      const used = await charactersIn([[outDir, '.html'], [localizationDir, '.json']]);
      const { css, files } = slices(await readFile(join(packFolder, 'index.css'), 'utf8'), letters, used);
      if (files.length === 0) throw new Error(`typesetting: ${letters.pack} has no "${letters.subset}" letters any more`);
      const target = join(outDir, folder);
      await mkdir(target, { recursive: true });
      await writeFile(join(target, 'letters.css'), css);
      await Promise.all(files.map((file) => copyFile(join(packFolder, 'files', file), join(target, file))));
      await copyFile(join(packFolder, 'LICENSE'), join(target, 'LICENSE.txt'));
    },
  };
}
