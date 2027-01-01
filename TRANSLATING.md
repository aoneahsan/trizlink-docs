# Translating these docs

The docs are written in English and have a place for nine more languages: Chinese (`zh-Hans`), Hindi (`hi`), Spanish (`es`),
Arabic (`ar`), French (`fr`), Brazilian Portuguese (`pt-BR`), Russian (`ru`), Japanese (`ja`) and Urdu (`ur`).

A language goes online when all of it is written. Until then no reader sees any of it, so you can write it page by page.
The examples here are French; put your own code where `fr` stands.

## The files of a language

Everything is in `i18n/fr/`.

| File | What it holds | Texts | Words |
|---|---|---:|---:|
| `docusaurus-plugin-content-docs/current/` | The pages, each under the path it has in `docs/` | 90 pages | 62,800 |
| `docusaurus-plugin-content-docs/current.json` | The groups of the sidebar | 15 | 90 |
| `docusaurus-theme-classic/navbar.json`, `footer.json` | The header and the footer | 30 | 70 |
| `code.json` | The pages made of code (home, apps, sitemap and so on) and the small words around every page | 225 | 1,800 |
| `words/home-guide.json` | The home page's account of everything Trizlink does | 179 | 2,570 |
| `words/site.json`, `words/platforms.json` | What search engines are told about the site, and where Trizlink runs | 43 | 310 |
| `words/ecosystem/` | The pages about the other products from Zaions, one file each | 366 | 5,920 |
| `same-as-english.json` | Your list of words that are the same in English, for the [check](#check) | | |

Set the repository up as the [README](./README.md#local-development) says. One command then lays out the JSON files with the
English texts in them, for you to replace:

```bash
yarn lang:check --start fr
```

Most of the theme's own words (*Next*, *Edit this page*) come in French already, from Docusaurus. Read them as well. Run the
command again when the English has grown: it adds what is new and leaves what you wrote.

A page begins as a copy of the English one. `docs/features/widgets.md` becomes
`i18n/fr/docusaurus-plugin-content-docs/current/features/widgets.md`, and the check then names every line of it that is still
in English.

## The order

| | What to write | Pages | Words |
|---:|---|---:|---:|
| 1 | `intro.md` and `getting-started/`. They introduce the things every other page speaks of. | 5 | 4,470 |
| 2 | `features/` | 26 | 25,340 |
| 3 | `account/` (3 pages, 3,430 words), `developers/` (8, 3,270), `guides/` (1, 1,630), `about/` (3, 4,210), `white-label/` (6, 1,670) | 21 | 14,210 |
| 4 | The JSON files. The home page, the sidebar and the footer repeat names your pages have by now. | | 10,760 |
| 5 | `compare/`. Write `index.md` and one company first: the other 36 pages are built the same way. | 38 | 18,800 |

Counted on 1 January 2027.

## What you write, and what stays

You write every sentence, heading and table cell, and the words in the square brackets of a link. Between the two `---` lines
at the top you write `title`, `title_meta`, `description`, `sidebar_label` and `keywords`. Keywords are what your readers type
into a search, so they needn't match the English ones.

In `code.json` and the three `docusaurus-…` files the text is the `message`, and its `description` tells you where it stands.
In `words/` the text stands alone behind its name.

These stay as they are:

- **The name of the file**, its `slug` and its `sidebar_position`.
- **The id behind a heading**, `{#make-one}`. Links to that part of the page lead to the id.
- **Addresses**, in both forms the docs use: `../features/widgets.md#shapes` and `/features/widgets#shapes`. Each takes your
  reader to your page.
- **Code**, in a block or between backticks, comments included.
- **Tags and slots**, such as `<a href="…">`, `<privacy>`, `{count}` and `{year}`. Put them where your sentence wants them.
- **The shape of the page**: as many paragraphs, steps and table rows, and the same words in bold.
- **Numbers**, in the digits 0 to 9 and with the separators of your language. A 1 or a 2 may become a word.
- **Names** of products, companies and platforms. Of Trizlink's plans, Free and Team are translated and Pro is not.

Two things of an English page stay out of yours: `last_update`, and a `<Head>` block with the `import` line above it. The
build takes the day from your file's history and makes the data for search engines from your words.

Most words in bold are buttons and screens of Trizlink. Write them the way trizlink.com shows them in your language.

## How your language is written here

Everywhere: `Trizlink` with a small l, curly quotation marks or your language's own, the one sign `…` instead of three dots,
and no invisible signs for direction. The build sets the direction of code, addresses and lists of names itself.

| | The reader | Signs and words |
|---|---|---|
| `zh-Hans` | 您 | the signs ，。、：；！？（） and …… · a space between Chinese and Latin letters or digits, none beside those signs or in a date (2026年12月22日) · a paragraph on one line |
| `hi` | आप, without gender | a sentence ends with । |
| `es` | tú | ¿ and ¡ · words all of Latin America knows |
| `ar` | without gender (يمكنك) | the signs ، ؛ ؟ · an English → is ← |
| `fr` | vous | « » · a narrow no-break space (U+202F) before ; : ! ? » and after «, a no-break space before % |
| `pt-BR` | você | tela, celular, arquivo, usuário, senha · a welcome is *Boas-vindas* |
| `ru` | вы, in small letters | « », and „ “ inside them · — with a space on both sides |
| `ja` | です・ます | the signs 、。：！？（） and 「」 · no space between Japanese and Latin letters or digits · a paragraph on one line |
| `ur` | آپ, without gender | the signs ۔ ، ؛ ؟ · the letters ک ہ ی, not their Arabic look-alikes · an English → is ← |

In Chinese and Japanese, stars beside a letter and a sign stay visible on the page. Write `[**词**](…)` for a bold link and
`**词**：` for a bold word before a colon.

## Plural forms

A few messages in `code.json` hold one sentence per plural form, with `|` between them: `{count} article|{count} articles`.

| | Forms, in this order | Said of |
|---|---|---|
| `zh-Hans`, `ja` | one sentence, no `\|` | every number |
| `hi`, `fr`, `pt-BR` | one, other | 0 and 1 · the rest |
| `es`, `ur` | one, other | 1 · the rest |
| `ru` | one, few, many | 1, 21, 31 … · 2 to 4, 22 to 24 … · 0, 5 to 20, 25 to 30 … |
| `ar` | zero, one, two, few, many, other | 0 · 1 · 2 · 3 to 10, 103 to 110 … · 11 to 99, 111 to 199 … · 100 to 102, 200 to 202 … |

A form that is said of a single number may put it in words (*un minuto*, دقيقتان). Every other form keeps its `{count}`.

## Check

```bash
yarn lang:check fr                    # what is missing and what is wrong, with its file and line
yarn lang:check fr features/widgets   # only the files with that in their path
yarn start --locale fr                # the docs in French at http://localhost:5962/fr/, English where nothing is written yet
```

`yarn start` warns that French isn't one of the site's languages, and shows it all the same.

When the check calls a word *still in English* and it is simply the same word in French, add it to `same-as-english.json`:
`["destination", "message"]`.

The check compares shapes, signs, numbers and names. Whether a sentence says what the English one says, it can't tell. Read
each page once from top to bottom without the English beside it. A `title` is cut in search results after about 60 letters
and a `description` after about 155, in Chinese and Japanese after half of that.

## Online

When `yarn lang:check fr` ends with *Ready*, add `'fr'` to `COMPLETE` in `src/lib/languages.ts`. The next build has the docs in
French under `/fr/`, and from then on `yarn build` stops when a French page or text is missing or broken. Commit the files
before you publish that build: the day on each page is the day git knows.

An English page then changes together with its translations, in one commit. The check notices a new page, heading, link or
number, and a new English heading without an id. Where an English sentence only says something else, it names the pages and
files of words that were committed before that change, as a notice that stops nothing; for `code.json` and the menus it
can't tell.
