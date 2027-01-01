# Trizlink Docs

The public documentation of **[Trizlink](https://trizlink.com)**, a link management platform for creators, marketers and
small teams, with short links, bio pages and click reports in one workspace.

- **Live docs:** https://docs.trizlink.com
- **Product:** https://trizlink.com
- **Android app:** https://play.google.com/store/apps/details?id=com.trizlink.app
- **Built with:** [Docusaurus 3](https://docusaurus.io), React and TypeScript
- **Author:** [Ahsan Mahmood](https://aoneahsan.com) ([aoneahsan@gmail.com](mailto:aoneahsan@gmail.com))

## What's here

| Folder | What it holds |
|---|---|
| `docs/getting-started/` | The first steps, the dashboard, and installing Trizlink |
| `docs/features/` | One page for each part of the product |
| `docs/account/` | Settings, plans and payment, the public profile |
| `docs/developers/` | The API, AI assistants, webhooks, calendar feeds, two-step sign-in |
| `docs/compare/` | How to move from 37 other products, one page each |
| `docs/white-label/` | Licensing Trizlink under another name |
| `docs/guides/`, `docs/about/` | The FAQ, privacy, the changelog and the team |
| `src/data/ecosystem-pages/` | The pages about the other products from Zaions |
| `i18n/` | The docs in other languages. How to write one: [TRANSLATING.md](./TRANSLATING.md) |

Every page is checked against the product's own source, and says what Trizlink does not do as plainly as what it does.

## Local development

This repo uses **yarn** for all local installs (never npm or pnpm).

```bash
yarn install      # install dependencies
yarn start        # local dev server on http://localhost:5962
yarn build        # production build in ./build, with its checks
yarn serve        # preview the built site on http://localhost:5963
yarn typecheck    # tsc --noEmit
yarn lang:check   # what a translation still lacks, see TRANSLATING.md
```

`yarn build` stops when something is wrong with the site: a link that leads nowhere, a product page that is missing or whose
title does not fit, a link with the wrong `rel`, or a 404 page that names an address of its own. Those two are in
`src/plugins/seo-contract.mts`. It also stops at a heading without its id, and at a page or a text that is missing in a
language that is online.

## Visit counting

The site counts visits only when the build is given the ids named in [`.env.example`](./.env.example). Without them nothing
is counted, and the [privacy page](https://docs.trizlink.com/about/privacy-and-data/#these-docs) says so by itself. No value
belongs in this repository.

## Deployment

**GitHub Pages only** (custom domain `docs.trizlink.com`). The site is built and looked at on our side, and the built files
are pushed to the `gh-pages` branch. A push to `main` publishes nothing. See [`DEPLOY.md`](./DEPLOY.md).

## License

MIT for this documentation. Trizlink the product is a separate, private codebase; this repo contains only the
public documentation.
