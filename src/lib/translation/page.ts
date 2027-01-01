import { MARK } from './conventions.ts';
import type { ParsedPage, Piece } from './markdown.ts';
import { labelFaults, lacking, messageFaults, namesPattern, plain, proseFaults, proseOf, questionFaults, short, stillEnglish, type Judge } from './text.ts';

/**
 * One page beside the English page it comes from. Both are cut at their headings, whose ids are the same in every
 * language, and a section is then compared with its own section: as many paragraphs, steps, rows and blocks of code, and
 * in each of them the same links, codes and bold words around a text in the reader's language.
 */

/** What is wrong, and the line of the translation where it is. */
export interface Fault {
  readonly line: number;
  readonly says: string;
}

/** A paragraph, a list item, a table's row, a block of code: what a section is counted in. */
interface Block {
  readonly kind: string;
  readonly piece: Piece;
  /** The texts in it: one, or a row's cells. */
  readonly texts: readonly (readonly Piece[])[];
}

interface Section {
  /** The heading's id, without which no link finds it. Empty above the first heading. */
  readonly id: string;
  readonly heading: Piece | undefined;
  readonly line: number;
  readonly pieces: Piece[];
}

const lineOf = (piece: Piece | undefined): number => piece?.position?.start.line ?? 1;
const flat = (piece: Piece): string => piece.value ?? (piece.children ?? []).map(flat).join('');
const counted = (n: number, thing: string): string => `${n} ${thing}${n === 1 ? '' : 's'}`;

const HEADING_ID = /\s*\{#([^{}]+)\}\s*$/;
const idOf = (heading: Piece): string => HEADING_ID.exec(flat(heading))?.[1] ?? '';
const titleOf = (section: Section): string => (section.heading === undefined ? 'above the first heading' : short(flat(section.heading).replace(HEADING_ID, '')));

/* Data for search engines, in the page's `<head>`. The build writes it for every page that has none, in its language. */
const isHeadBlock = ({ type, name, value }: Piece): boolean =>
  (type === 'mdxJsxFlowElement' && name === 'Head') || (type === 'mdxjsEsm' && /^import Head from '@docusaurus\/Head';$/.test(value?.trim() ?? ''));

function sectionsOf(pieces: readonly Piece[]): Section[] {
  const sections: Section[] = [{ id: '', heading: undefined, line: lineOf(pieces.find(({ type }) => type !== 'yaml')), pieces: [] }];
  for (const piece of pieces) {
    if (piece.type === 'heading') sections.push({ id: idOf(piece), heading: piece, line: lineOf(piece), pieces: [] });
    else if (!isHeadBlock(piece)) sections.at(-1)?.pieces.push(piece);
  }
  return sections;
}

function blocksOf(pieces: readonly Piece[], first = 'paragraph'): Block[] {
  return pieces.flatMap((piece, at): Block[] => {
    const inside = piece.children ?? [];
    switch (piece.type) {
      case 'paragraph': return [{ kind: at === 0 ? first : 'paragraph', piece, texts: [inside] }];
      case 'heading': return [{ kind: 'heading', piece, texts: [inside] }];
      case 'list': return inside.flatMap((item) => blocksOf(item.children ?? [], piece.ordered === true ? 'numbered step' : 'list item'));
      case 'table': return inside.map((row) => ({ kind: 'table row', piece: row, texts: (row.children ?? []).map((cell) => cell.children ?? []) }));
      case 'blockquote': return blocksOf(inside, 'quotation');
      case 'code': return [{ kind: 'code block', piece, texts: [] }];
      case 'containerDirective': return [{ kind: 'note', piece, texts: [] }, ...blocksOf(inside)];
      case 'mdxJsxFlowElement': return [{ kind: `<${piece.name ?? ''}> block`, piece, texts: [] }, ...blocksOf(inside)];
      case 'mdxFlowExpression': return [{ kind: 'brace expression', piece, texts: [] }];
      case 'mdxjsEsm': return [{ kind: 'import', piece, texts: [] }];
      case 'thematicBreak': return [{ kind: 'dividing line', piece, texts: [] }];
      default: return [];
    }
  });
}

/** A text taken apart: its words, and what in it is the same in every language. */
interface Inline {
  text: string;
  readonly links: string[];
  readonly codes: string[];
  readonly pictures: string[];
  readonly tags: string[];
  readonly bold: string[];
  readonly italic: string[];
  /** What the page's format reads as a command and a writer meant as text. */
  readonly commands: string[];
}

/** A tag as it is written, without the address of a link: that is compared as a link. */
function tagOf(piece: Piece): string {
  const attributes = Array.isArray(piece.attributes) ? (piece.attributes as readonly { name?: string; value?: unknown }[]) : [];
  const written = attributes.filter(({ name }) => name !== 'href')
    .map(({ name = '{…}', value }) => `${name}="${typeof value === 'string' ? value : ((value as { value?: string } | null | undefined)?.value ?? '')}"`);
  return `<${[piece.name ?? '', ...written].join(' ')}>`;
}

function inlineOf(pieces: readonly Piece[]): Inline {
  const found: Inline = { text: '', links: [], codes: [], pictures: [], tags: [], bold: [], italic: [], commands: [] };
  const read = (piece: Piece): void => {
    if (piece.type === 'inlineCode') {
      found.codes.push(piece.value ?? '');
      found.text += MARK;
      return;
    }
    if (piece.type === 'mdxTextExpression') found.commands.push(`{${piece.value ?? ''}}`);
    if (piece.type === 'textDirective') {
      found.commands.push(`:${piece.name ?? ''}`);
      found.text += `:${piece.name ?? ''}`;
    }
    if (piece.type === 'link') found.links.push(piece.url ?? '');
    if (piece.type === 'image') {
      found.pictures.push(piece.url ?? '');
      found.text += piece.alt ?? '';
    }
    if (piece.type === 'strong') found.bold.push(flat(piece));
    if (piece.type === 'emphasis') found.italic.push(flat(piece));
    if (piece.type === 'mdxJsxTextElement') {
      found.tags.push(tagOf(piece));
      const href = Array.isArray(piece.attributes) ? (piece.attributes as readonly { name?: string; value?: unknown }[]).find(({ name }) => name === 'href') : undefined;
      if (typeof href?.value === 'string') found.links.push(href.value);
    }
    if (piece.type === 'text') found.text += piece.value ?? '';
    if (piece.type === 'break') found.text += '\n';
    piece.children?.forEach(read);
  };
  pieces.forEach(read);
  return found;
}

const both = (english: readonly string[], own: readonly string[], name: (thing: string) => string): string[] => [
  ...lacking(english, own).map((thing) => `${name(thing)} is missing`),
  ...lacking(own, english).map((thing) => `${name(thing)} is not in the English text`),
];

/** What is wrong with one text of a page: a paragraph, a heading without its id, a cell. */
function textFaults(judge: Judge, englishPieces: readonly Piece[], ownPieces: readonly Piece[]): string[] {
  const english = inlineOf(englishPieces);
  const own = inlineOf(ownPieces);
  const words = { english: proseOf(english.text.replace(HEADING_ID, '')), own: proseOf(own.text.replace(HEADING_ID, '')) };
  if (words.own.trim() === '' && words.english.trim() !== '') return [`no text, in English ${short(words.english)}`];
  const faults = [
    ...both(english.links, own.links, (link) => `the link to ${link}`),
    ...both(english.codes, own.codes, (code) => `\`${code}\``),
    ...both(english.pictures, own.pictures, (picture) => `the picture ${picture}`),
    ...both(english.tags, own.tags, (tag) => tag),
    ...lacking(own.commands, english.commands).map((command) => (command.startsWith(':')
      ? `${command} is read as a command: put a space behind the colon`
      : `${command} is read as code: write it as \`${command}\``)),
  ];
  const sign = /\*+|\]\(|(?<!\w)_{1,2}(?=\S)/.exec(own.text);
  if (sign !== null && !english.text.includes(sign[0])) {
    const place = short(own.text.slice(Math.max(0, sign.index - 12), sign.index + 12));
    faults.push(`${sign[0]} stays visible on the page (at ${place}): write [**words**](…) for a link, keep quotation marks and signs outside the stars, or leave a space beside them`);
  } else {
    if (own.bold.length !== english.bold.length) faults.push(`${counted(own.bold.length, 'bold part')}, in English ${english.bold.length}`);
    if (own.italic.length !== english.italic.length) faults.push(`${counted(own.italic.length, 'part')} in italics, in English ${english.italic.length}`);
  }
  const labels = plain(words.own) === plain(words.english) ? [] : labelFaults(judge, [...english.bold, ...english.italic], [...own.bold, ...own.italic]);
  return [...new Set([...faults, ...labels, ...proseFaults(judge, words.english, words.own)])];
}

function blockFaults(judge: Judge, english: Block, own: Block): Fault[] {
  const line = lineOf(own.piece);
  const say = (says: string): Fault[] => [{ line, says }];
  if (english.texts.length !== own.texts.length) return say(`a row of ${counted(own.texts.length, 'cell')}, in English ${english.texts.length}`);
  if (english.texts.length > 0) return english.texts.flatMap((text, at) => textFaults(judge, text, own.texts[at] ?? []).map((says) => ({ line, says })));
  const [was, is] = [english.piece, own.piece];
  if (was.type === 'code' && was.value !== is.value) {
    const [lines, ownLines] = [(was.value ?? '').split('\n'), (is.value ?? '').split('\n')];
    const at = ownLines.findIndex((text, i) => text !== lines[i]);
    return [{ line: line + 1 + Math.max(0, at), says: `the code is changed: ${short(ownLines[at] ?? 'a line is missing')}` }];
  }
  if (was.type === 'code' && (was.lang !== is.lang || was.meta !== is.meta)) return say(`the line that opens the code block is changed: \`\`\`${[was.lang, was.meta].filter(Boolean).join(' ')} in English`);
  if (was.type === 'containerDirective' && was.name !== is.name) return say(`a note :::${is.name ?? ''}, in English :::${was.name ?? ''}`);
  if (was.type === 'mdxJsxFlowElement' && tagOf(was) !== tagOf(is)) return say(`${tagOf(is)}, in English ${tagOf(was)}`);
  if ((was.type === 'mdxjsEsm' || was.type === 'mdxFlowExpression') && was.value !== is.value) return say(`changed: ${short(is.value ?? '')}`);
  return [];
}

function sectionFaults(judge: Judge, english: Section, own: Section): Fault[] {
  const [wanted, got] = [blocksOf(english.pieces), blocksOf(own.pieces)];
  const heading = english.heading === undefined || own.heading === undefined ? [] : [
    ...(english.heading.depth === own.heading.depth ? [] : [{ line: own.line, says: `a heading with ${own.heading.depth} #, in English ${english.heading.depth}` }]),
    ...questionFaults(flat(english.heading).replace(HEADING_ID, ''), flat(own.heading).replace(HEADING_ID, '')).map((says) => ({ line: own.line, says })),
    ...textFaults(judge, english.heading.children ?? [], own.heading.children ?? []).map((says) => ({ line: own.line, says })),
  ];
  return [...heading, ...[...new Set([...wanted, ...got].map(({ kind }) => kind))].flatMap((kind): Fault[] => {
    const [source, mine] = [wanted, got].map((blocks) => blocks.filter((block) => block.kind === kind)) as [Block[], Block[]];
    if (source.length !== mine.length) return [{ line: own.line, says: `${titleOf(own)}: ${counted(mine.length, kind)}, in English ${source.length}` }];
    return source.flatMap((block, at) => blockFaults(judge, block, mine[at] ?? block));
  })];
}

/** Pairs the sections of two pages by their ids, and says which ids are lost, new, doubled or out of order. */
function pairSections(english: readonly Section[], own: readonly Section[]): { pairs: (readonly [Section, Section])[]; faults: Fault[] } {
  const pairs: (readonly [Section, Section])[] = [];
  const faults: Fault[] = [];
  const keyOf = (section: Section): string => (section.heading?.depth === 1 ? 'the page’s title' : section.id);
  const known = new Set(english.map(keyOf));
  const strangers = own.filter((section) => !known.has(keyOf(section)) || (keyOf(section) === '' && section.heading !== undefined));
  let before = -1;
  for (const section of english) {
    const same = own.filter((candidate) => keyOf(candidate) === keyOf(section) && !strangers.includes(candidate));
    const at = english.indexOf(section);
    /* A heading that lost its id is still the one at its place, when as many headings are there. */
    const byPlace = same.length === 0 && own.length === english.length ? own[at] : undefined;
    const match = same[0] ?? (byPlace !== undefined && strangers.includes(byPlace) ? byPlace : undefined);
    if (match === undefined) {
      faults.push({ line: 1, says: section.heading?.depth === 1 ? 'the page’s title (#) is missing' : `the section {#${section.id}} is missing, in English ${titleOf(section)}` });
      continue;
    }
    if (match === byPlace) {
      strangers.splice(strangers.indexOf(match), 1);
      faults.push({ line: match.line, says: match.id === '' ? `the heading has no id: {#${section.id}} belongs behind it` : `the heading’s id is {#${match.id}}, in English {#${section.id}}` });
    }
    if (same.length > 1) faults.push({ line: same[1]?.line ?? 1, says: `{#${section.id}} stands behind two headings` });
    if (own.indexOf(match) < before) faults.push({ line: match.line, says: `the section {#${section.id}} stands earlier than in English` });
    before = Math.max(before, own.indexOf(match));
    pairs.push([section, match]);
  }
  return { pairs, faults: [...faults, ...strangers.map((section) => ({ line: section.line, says: `the heading ${titleOf(section)} is not in the English page` }))] };
}

const TRANSLATED = new Set(['title', 'description', 'sidebar_label', 'title_meta']);
const words = (value: unknown): string => (typeof value === 'string' ? value : JSON.stringify(value));

/** What stands between the two `---` lines. */
function frontFaults(judge: Judge, english: ParsedPage['front'], own: ParsedPage['front'], lineAt: (key: string) => number): Fault[] {
  const keys = Object.keys(english).filter((key) => key !== 'last_update');
  const missing = keys.filter((key) => own[key] === undefined).map((key) => ({ line: 1, says: `${key}: is missing between the --- lines` }));
  const extra = Object.keys(own).filter((key) => english[key] === undefined || key === 'last_update')
    .map((key) => ({ line: lineAt(key), says: key === 'last_update' ? 'last_update: stays out, the day comes from the file’s history' : `${key}: is not in the English page` }));
  const wrong = keys.filter((key) => own[key] !== undefined).flatMap((key): string[] => {
    if (TRANSLATED.has(key)) return messageFaults(judge, key, words(english[key]), words(own[key])).map((says) => `${key}: ${says}`);
    if (key !== 'keywords') return words(english[key]) === words(own[key]) ? [] : [`${key}: is ${words(own[key])}, in English ${words(english[key])}`];
    return keywordFaults(judge, english[key], own[key]);
  });
  return [...missing, ...extra, ...wrong.map((says) => ({ line: lineAt(says.slice(0, says.indexOf(':'))), says }))];
}

/** Search words are the reader's own, so they needn't match the English ones one by one. */
function keywordFaults(judge: Judge, english: unknown, own: unknown): string[] {
  if (!Array.isArray(english) || !Array.isArray(own)) return ['keywords: is a list, one line for each'];
  const inSmallLetters: Judge = { ...judge, names: namesPattern(judge.nameList, 'gi') };
  const left = own.map(String).filter((word) => english.map(String).some((source) => plain(source) === plain(word)) && stillEnglish(inSmallLetters, word, word).length > 0);
  return [
    ...(own.length * 2 < english.length || own.length > english.length + 2 ? [`keywords: ${own.length}, in English ${english.length}`] : []),
    ...(new Set(own.map((word) => plain(String(word)))).size < own.length ? ['keywords: one stands there twice'] : []),
    ...left.map((word) => `keywords: still in English: ${short(word)}`),
  ];
}

/** Every word of a page, so a name can be looked for in all of it. */
const allWords = (page: ParsedPage): string =>
  [words(page.front.title), words(page.front.description), ...page.body.filter((piece) => !isHeadBlock(piece) && piece.type !== 'code').map((piece) => textIn(piece))].join('\n');
const textIn = (piece: Piece): string => (piece.type === 'text' ? (piece.value ?? '') : (piece.children ?? []).map(textIn).join(piece.type === 'paragraph' ? '' : ' '));

/** The names another company gives its plans, on the page that compares it with us: they stay as that company writes them. */
function planNames(page: ParsedPage): string[] {
  return page.body.filter(({ type }) => type === 'table').flatMap(({ children: rows = [] }) => {
    const first = rows.map((row) => flat(row.children?.[0] ?? { type: 'text' }).trim());
    return first[0] === 'Plan' && rows[0]?.children?.length === 4 ? first.slice(1) : [];
  });
}

/**
 * Compares a translated page with its English page.
 *
 * @param judge - the language
 * @param english - the English page, parsed
 * @param own - the translation, parsed
 * @param ownText - the translation as it is written, to find the lines of its head
 * @returns what is wrong, in the order of its lines
 */
export function pageFaults(judge: Judge, english: ParsedPage, own: ParsedPage, ownText: string): Fault[] {
  const lines = ownText.split('\n');
  const names = [...judge.nameList, ...planNames(english)];
  const here: Judge = { ...judge, names: namesPattern(names), nameList: names };
  const { pairs, faults } = pairSections(sectionsOf(english.body), sectionsOf(own.body));
  const headBlock = own.body.find(isHeadBlock);
  const [englishWords, ownWords] = [allWords(english), allWords(own)];
  const lost = judge.keptNames.filter((name) => namesPattern([name], '').test(englishWords) && !namesPattern([name], '').test(ownWords));
  return [
    ...frontFaults(here, english.front, own.front, (key) => Math.max(1, lines.findIndex((line) => line.startsWith(`${key}:`)) + 1)),
    ...(headBlock === undefined ? [] : [{ line: lineOf(headBlock), says: 'the <Head> block and its import stay out: the build writes that data itself' }]),
    ...faults,
    ...pairs.flatMap(([source, mine]) => sectionFaults(here, source, mine)),
    ...lost.map((name) => ({ line: 1, says: `${name} is named in the English page and not here` })),
  ].sort((a, b) => a.line - b.line);
}
