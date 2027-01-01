import { Fragment, type ReactNode } from 'react';

/**
 * A sentence with a link in it, kept whole for whoever translates it. The message reads
 * `More answers are in <faq>the FAQ</faq>.`, and `parts.faq` says what the words between the two tags become. Each
 * language puts the tags where its own sentence wants them, and `yarn lang:check` sees to it that none goes missing.
 *
 * @param props.text - the message, already in the page's language
 * @param props.parts - for each tag, what to draw around its words
 */
export default function Sentence({
  text,
  parts,
}: {
  readonly text: string;
  readonly parts: Readonly<Record<string, (words: string) => ReactNode>>;
}): ReactNode {
  return text.split(/(<[a-z]+>[^<]*<\/[a-z]+>)/i).map((piece, i) => {
    const [, tag = '', words = ''] = /^<([a-z]+)>([^<]*)<\/\1>$/i.exec(piece) ?? [];
    return <Fragment key={i}>{parts[tag]?.(words) ?? piece}</Fragment>;
  });
}
