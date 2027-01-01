import type { LanguageCode } from '../languages.ts';

/**
 * What a machine can read of a language's own way of writing, and the names no language changes. `TRANSLATING.md` says
 * the same in words; a rule changed here is changed there.
 */

/** What may not stand in a text, and what is said when it does. */
export type Convention = readonly [pattern: RegExp, says: string];

/** Stands for what nobody translates inside a text (code, a slot, an address), so the signs beside it are still seen beside something. */
export const MARK = '\uFFFC';

/** In every language. */
export const EVERYWHERE: readonly Convention[] = [
  [/TrizLink|TRIZLINK|trizLink/, 'the name is written Trizlink'],
  [/\.{3}/, 'an ellipsis is the one sign …, not three dots'],
  [/\S {2,}\S/, 'two spaces in a row'],
  [/["']/, 'a straight quotation mark or apostrophe: use the signs of your language'],
  [/[\u00AD\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/, 'an invisible sign: the page sets direction and breaks by itself'],
  [/[\u0660-\u0669\u06F0-\u06F9\u0966-\u096F\uFF10-\uFF19]/, 'digits are 0 to 9 in every language here'],
  [/\uFFFD/, 'a broken character'],
];

const HAN = '\\p{Script=Han}';
const KANA = `${HAN}\\p{Script=Hiragana}\\p{Script=Katakana}ー`;
/** Punctuation as wide as a character: it brings its own space. */
const WIDE = '，。、：；！？（）《》“”「」';
const of = (...pieces: string[]): RegExp => new RegExp(pieces.join('|'), 'u');

/** By language. English has none: these docs are written in it. */
export const CONVENTIONS: Readonly<Record<Exclude<LanguageCode, 'en'>, readonly Convention[]>> = {
  'zh-Hans': [
    [of(`[${HAN}][A-Za-z0-9]`, `[A-Za-z0-9%][${HAN}]`), 'one space between Chinese and Latin letters or digits'],
    [of(`[${WIDE}] `, ` [${WIDE}]`), 'no space beside full-width punctuation'],
    [of(`[${HAN}${WIDE}]\\n[${HAN}${WIDE}]`, `[${WIDE}]\\n`, `\\n[${WIDE}]`), 'a line break inside a Chinese paragraph shows as a gap: write the paragraph on one line'],
    [of(`[${HAN}A-Za-z0-9${MARK})）] ?[,;!?](?=\\s|$)`, `[${HAN}A-Za-z0-9${MARK})）]\\.(?=\\s|$)`, `[${HAN}][,.:;!?()]`, `[()][${HAN}]`), 'full-width punctuation: ，。、：；！？（）'],
    [of(`[${HAN}]…(?!…)`), 'an ellipsis is ……'],
    [/你/, 'the reader is 您'],
  ],
  hi: [
    [of(`[\\p{Script=Devanagari}A-Za-z0-9${MARK})]\\.(?=\\s|$)`), 'a sentence ends with ।'],
    [/(?<![\p{L}\p{M}])(?:तुम|तू)(?![\p{L}\p{M}])/u, 'the reader is आप'],
  ],
  es: [
    [/(?<=^|[.!?…)]\s)[^¿?]*\?/u, 'a question opens with ¿'],
    [/(?<=^|[.!?…)]\s)[^¡!]*!/u, 'an exclamation opens with ¡'],
    [/(?<!\p{L})usted(?!\p{L})/iu, 'the reader is tú'],
  ],
  ar: [
    [of(`\\p{Script=Arabic} ?[,;?]`, `[A-Za-z0-9${MARK})] ?[,;?](?=\\s|$)`), 'Arabic signs: ، ؛ ؟'],
  ],
  fr: [
    [/[^\s?!][;!?»]|[^\s]:(?!\d)|[^\s\d]:(?=\d)|[ \u00A0\n][;:!?»]|«(?!\u202F)/, 'a narrow no-break space (U+202F) goes before ; : ! ? » and after «'],
    [/\d[ \n]?%/, 'a no-break space goes before %'],
    [/^[^«]*[“”]/, 'quotation marks are « »'],
    [/(?<!\p{L})(?:tu|toi)(?!\p{L})/iu, 'the reader is vous'],
  ],
  'pt-BR': [
    [/bem-vind/i, 'a welcome is Boas-vindas'],
    [/(?<!\p{L})(?:ecrã|telemóve(?:l|is)|ficheiros?|utilizador(?:es)?|palavras?-passe)(?!\p{L})/iu, 'Brazilian words: tela, celular, arquivo, usuário, senha'],
    [/(?<!\p{L})tu(?!\p{L})/iu, 'the reader is você'],
  ],
  ru: [
    [/”|^[^„]*“/, 'quotation marks are « », and „ “ inside them'],
    [/[ \u00A0\n]-[ \u00A0\n]/, 'a dash is —'],
    [/(?<=[\p{Ll},;:] )В(?:ы|ас|ам|ами|аш\p{L}*)(?!\p{L})/u, 'the reader is вы, in small letters'],
  ],
  ja: [
    [of(`[${KANA}] [A-Za-z0-9]`, `[A-Za-z0-9] [${KANA}]`), 'no space between Japanese and Latin letters or digits'],
    [of(`[${WIDE}] `, ` [${WIDE}]`), 'no space beside full-width punctuation'],
    [of(`[${KANA}${WIDE}]\\n[${KANA}${WIDE}]`, `[${WIDE}]\\n`, `\\n[${WIDE}]`), 'a line break inside a Japanese paragraph shows as a gap: write the paragraph on one line'],
    [of(`[${KANA}A-Za-z0-9${MARK})）] ?[,;!?](?=\\s|$)`, `[${KANA}A-Za-z0-9${MARK})）]\\.(?=\\s|$)`, `[${KANA}][,.:;!?()]`, `[()][${KANA}]`), 'full-width punctuation: 、。：！？（）'],
    [/[“”]/, 'quotation marks are 「」'],
    [/[\uFF61-\uFF9F]/, 'katakana is full-width'],
  ],
  ur: [
    [of(`\\p{Script=Arabic} ?[,;?]`, `[A-Za-z0-9${MARK})] ?[,;?](?=\\s|$)`, `[\\p{Script=Arabic}A-Za-z0-9${MARK})]\\.(?=\\s|$)`), 'Urdu signs: ۔ ، ؛ ؟'],
    [/[\u0643\u0647\u0649\u064A]/, 'Urdu letters ک ہ ی, not the Arabic ك ه ي'],
    [/(?<!\p{L})تم(?!\p{L})/u, 'the reader is آپ'],
  ],
};

/** The letters a language is written in where they are not Latin ones: a text without any is code or a name. */
export const SCRIPT: Readonly<Partial<Record<LanguageCode, RegExp>>> = {
  'zh-Hans': new RegExp(`[${HAN}]`, 'u'),
  hi: /\p{Script=Devanagari}/u,
  ar: /\p{Script=Arabic}/u,
  ru: /\p{Script=Cyrillic}/u,
  ja: new RegExp(`[${KANA}]`, 'u'),
  ur: /\p{Script=Arabic}/u,
};

/**
 * The shortest a longer passage can be in a language, as a share of the English one's letters. Far below what a
 * translation needs, so what is shorter has lost a sentence.
 */
export const SHORTEST: Readonly<Record<Exclude<LanguageCode, 'en'>, number>> = {
  'zh-Hans': 0.16, ja: 0.24, ar: 0.42, ur: 0.45, hi: 0.5, ru: 0.55, es: 0.6, fr: 0.6, 'pt-BR': 0.6,
};

/**
 * Names that stay in Latin letters, as they write themselves, in every language: a page that has one in English has it
 * in the translation. Our other products and the companies on the comparison pages come from the site's own data.
 */
export const NAMES: readonly string[] = [
  'Trizlink', 'Zaions', 'FilesHub', 'ZTools',
  'Amplitude', 'Anthropic', 'Apple', 'Bluesky', 'ChatGPT', 'Chrome Web Store', 'Claude', 'Claude Code', 'Cloudflare', 'Facebook', 'GitHub', 'Gmail',
  'Google', 'Google Ads', 'Google Analytics', 'Google Maps', 'Google Play', 'Groq', 'Instagram', 'LinkedIn', 'Mastodon', 'Microsoft', 'Microsoft Clarity',
  'OpenAI', 'Pinterest', 'Polar', 'Sentry', 'Snapchat', 'Spotify', 'Supabase', 'TikTok', 'Vimeo', 'WhatsApp', 'YouTube',
];

/** Names that are everyday words or signs as well: they stay as they are, but a page is not searched for them. */
export const MORE_NAMES: readonly string[] = [
  'Pro', 'Spark', 'Pulse', 'Surge', 'Meta', 'Cursor', 'Threads', 'Wise', 'Linux', 'Mac', 'macOS', 'Windows', 'Android', 'iOS', 'iPhone', 'iPad',
  'Chrome', 'Edge', 'Firefox', 'Safari', 'Node', 'Node.js', 'PHP', 'Python', 'JavaScript', 'Acme', 'Ada Lovelace', 'Harbourline',
  'Bricolage', 'Public Sans', 'JetBrains', 'Standard Webhooks', 'px', 'KB', 'MB', 'GB',
];
