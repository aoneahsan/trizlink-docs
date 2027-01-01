# CLAUDE.md — trizlink-docs

**Last Updated:** 2027-01-02
**Mirror of `AGENTS.md`** — identical except this header. Update one, update the other.

| Context Budget Last Verified | 2027-01-02 — this guide and the kit guide above it are 18 KB together. Re-check due 2027-02-01. |
|---|---|

Public Docusaurus documentation site for **Trizlink** (https://trizlink.com), a link-management platform.

✅ **Every page describes the REBUILT app.** 52 docs pages and 38 comparison pages. The day each of the 52
was last read against `../trizlink/src` is in `docs/tracking/trizlink-docs-content-tracker.json` (newest: 2027-01-01). 🔴 Derive from `../trizlink/src`, never from `../trizlink-old/` and never from
memory — the legacy tree is read-only reference material and has not been a source for these docs since 2026-08-31.

Fleet law auto-loads from `~/.claude/rules/` at session start — **never restate a global rule here.** This
file carries only what is true of *this* repo.

## Identity

| Key | Value |
|---|---|
| Repo | `trizlink-docs` (PUBLIC — never commit secrets) · branch `main` |
| Type | Docusaurus 3 documentation site (classic preset + Mermaid) + a local `discovery-feed` plugin emitting `feed.xml` + a local `ecosystem-pages` plugin building `/ecosystem/<product>/` from `src/data/ecosystem-pages/en/` (the build stops on a missing page) |
| Package manager | yarn (NEVER npm/pnpm) |
| Node | 26.15.1 (`.nvmrc`, `engines >=26.15.1`) · Yarn 4.19.0 · packages: `docs/PACKAGES.md` (excluded from the site) |
| Author | Ahsan Mahmood ([aoneahsan@gmail.com](mailto:aoneahsan@gmail.com)) |
| Live URL | https://docs.trizlink.com — **GitHub Pages only** (`server: GitHub.com`; `DONE-002` removed the Firebase offer) |
| Product (app) | https://trizlink.com · Android: https://play.google.com/store/apps/details?id=com.trizlink.app (Play serves the rebuild since 2.15.0, owner-confirmed 2026-10-28) |
| Sibling projects | **`../trizlink/`** — the LIVE rebuilt app (PRIVATE, branch `main` since the 2026-10-27 cutover): the ONLY source of truth for product facts · `../trizlink-old/` — legacy, read-only, never a source · the kit records one level up (`../docs/PROJECT-STATUS.md` first, `../docs/PROJECT-CONTEXT.md`) |
| Dev ports | start 5962 · serve 5963 |
| Content tracker | `docs/tracking/trizlink-docs-content-tracker.json` |
| Search discovery | enrolled as surface `docs` of project `aoneahsan/trizlink`; findings land in `../trizlink/SEARCH-DISCOVERY-ISSUES.md`; the IndexNow key file is `static/5ec21df431ff3d1dbf8dd7052aad9671.txt` |
| Gitignore Last Verified | 2026-06-24 |

<!-- fleet:node-26-15-1 v1 --> Node 26.15.1 LTS (.nvmrc), packages latest — 2027-01-01
<!-- fleet:dependency-currency-2026-12 v1 --> Node 26.15.1, Yarn 4.19.0, TypeScript 7.1; every package at its latest, six `resolutions` explained in `docs/PACKAGES.md` — 2027-01-01

## Critical rules

| Rule | Detail |
|---|---|
| Public repo — no secrets | NEVER commit `.env`, API keys, or anything from the private `trizlink` app. `docs/MANUAL-TASKS.md`, `docs/DONE-TASKS.md` and internal feature plans are excluded from the build (`docusaurus.config.ts` → `docs.exclude`) |
| Yarn only | Never `npm install`/`pnpm add`. Only `yarn.lock`. |
| No dev server in agent runs | Verify with `yarn typecheck` + `yarn build`; `yarn start`/`yarn serve` are the owner's. |
| Single source of truth | Every product fact reflects the rebuilt app's source. No invented features, endpoints or limits. Read `../trizlink/src` before documenting. |
| Honest framing | Say what Trizlink does NOT do as plainly as what it does: Google-only sign-in, no browser extension (deferred), custom-domain **serving** deferred, posting to X, Facebook and Instagram waiting for their developer apps, AI metered with BYOK. No fabricated stats, no hype. |
| The spelling is **Trizlink** | Never `TrizLink` — the Story Bible (`../trizlink/docs/story/story-bible.md` §7) bans the camel-cased form. |
| Copy is a story surface | The landing prose is GATE-4 approved (2026-09-05). A change to it is a **proposal** under `D-STORY-PROPOSES`, never a silent edit. |
| onBrokenLinks: throw | Internal doc links must resolve or the build fails. |
| One commit per batch | One commit per docs batch — not per file. |

## Verification commands

```bash
yarn typecheck       # tsc --noEmit (single-config layout — correct here)
yarn build           # docusaurus build → ./build, incl. feed.xml from the discovery-feed plugin
```

Every heading in `docs/` and `blog/` carries its id; `yarn write-heading-ids . <file>` writes it. `yarn build` runs
`yarn lang:check` first. Once a language is in `COMPLETE` (`src/lib/languages.ts`), an English page changes together with
its translations, in one commit. How a translation is written: `TRANSLATING.md`.

## Structure

```
docs/
  intro.md
  getting-started/{create-account, quick-start, install-trizlink, the-dashboard}.md
  account/{settings, plans-and-payment, public-profile-and-achievements}.md
  features/{short-links, link-in-bio, qr-codes, analytics, custom-domains, link-organization,
            tracking-and-utm, workspaces-and-teams, social-media, widgets, ai-features-byok,
            api-access, utility-tools, browser-extension, theme-customizer, sharing,
            page-tours-and-walkthrough, phone-app-view, referrals, ai-levels-and-voice, app-updates,
            release-management, traffic-alerts, funnels-and-attribution, reports, custom-dashboards}.md
  developers/{index, authentication, api, mcp, webhooks, calendar-feed, two-step-sign-in, changelog}.md
  white-label/*.md · compare/*.md            (compare/: how to move from 37 other products, one page each)
  guides/faq.md
  about/{privacy-and-data, changelog, about-the-author}.md   (about-the-author is the team page since 2026-10-30)
  MANUAL-TASKS.md · DONE-TASKS.md            (excluded from the build)
blog/   authors.yml + posts (one .md each; the blog stays off until the first post)
src/css/custom.css · src/pages/{index,feed,sitemap,ecosystem,about-developer,apps}.tsx · src/plugins/{discoveryFeed,ecosystem-pages,faq-schema}.ts
src/plugins/seo-contract.mts (stops a build whose links, 404, titles or languages break the contract)
src/lib/languages.ts (the ten languages; COMPLETE = online here, APP_COMPLETE = online on trizlink.com) · src/lib/translation/ + src/plugins/language-contract.mts (yarn lang:check)
src/components/LanguageSwitcher/ + src/plugins/language-switcher.ts (globe, footer button, one list; only in a build with a second language)
src/plugins/{sitemap,typesetting}.ts · src/lib/direction.ts (each page's day, a script's letters and sizes, the direction of code and addresses)
src/clientModules/analytics.ts · src/lib/analytics-ids.ts · src/components/{FirstVisitNotice,Counted}   (visit counting, off without its ids)
src/theme/ (Root, SiteMetadata, NavbarItem, Footer/LinkItem, EditThisPage: the link law and the notice)
src/components/ecosystem/ (More from Zaions band, /ecosystem views, product page) · src/data/{blog,ecosystem,owner}.ts + vendored ecosystem.json, owner-profile.json
static/{robots.txt, llms.txt, humans.txt, CNAME, 5ec21df431ff3d1dbf8dd7052aad9671.txt, img/*}
docusaurus.config.ts · sidebars.ts
gh-pages branch (generated build; GitHub Pages)
```

## Visit counting

`GA_MEASUREMENT_ID`, `AMPLITUDE_API_KEY` and `CLARITY_PROJECT_ID` (`.env.example`) switch the three tools on, each by
itself; without them a build counts nothing and says so. They are the ids trizlink.com is built with. Set them in the
shell, or in a git-ignored `.env`, for the build that is deployed. The privacy page and the first-visit bar follow what
that build has (`Counted`, `src/theme/Root`), so change `docs/about/privacy-and-data.md` with `analytics.ts`.

## Blog

`blog/` holds the team's posts, one `.md` each (front matter: `slug`, `title`, `description`, `authors: [team]`, `image`,
`date`; `{/* truncate */}` after the opening line), each image in `static/img/social/`. Empty, the blog stays off; the first
post turns on the blog, its RSS and Atom feeds, its sitemap entries (`/blog` dated by its newest post), its Blog section
on `/sitemap` and its place in `/feed` and `/feed.xml`, and the Blog links. The words live in `src/data/blog.ts` (2026-11-22).

## Deployment

**GitHub Pages only** — build and verify locally, then publish generated `build/` to `gh-pages` with a normal fast-forward push. A `main` push records source only. See `DEPLOY.md`. 🔴 Never Firebase: this repo has no `firebase.json` and never had one.

**Committing and pushing this repo is NOT owner-only.** It is the docs site of an ordinary own production
product, so the agent commits and pushes it **directly** — owner directive 2026-08-17. Read the push output and
quote any `Bypassed rule violations` line. Full law: `~/.claude/rules/docs-sites.md`.

<!-- The markers below are kept so the fleet writes that placed them stay no-ops. The prose each one guarded
     restated global law that auto-loads anyway, and was deleted on 2026-08-17. -->
<!-- RULE:main-context-model-workflow v2026-07-16 -->

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
