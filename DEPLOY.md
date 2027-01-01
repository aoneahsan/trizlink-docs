# Deploying Trizlink Docs

The docs site is served by **GitHub Pages, and only GitHub Pages**, at `https://docs.trizlink.com`. It has never been on
Firebase, and this repo has no `firebase.json`.

## Build

Commit first. The sitemap and the feed take a page's date from git, so a build made before the commit shows the old one.

```bash
yarn install
yarn typecheck
yarn build        # → ./build  (with CNAME, robots.txt, llms.txt, sitemap.xml and feed.xml)
```

Set the three ids from [`.env.example`](./.env.example) in the shell or in a `.env` beside it, or the site counts no visits.
The build prints which of the three are on:

```text
Visit counting in this build: Google Analytics on, Amplitude on, Microsoft Clarity on
```

The values are the ones trizlink.com is built with. They are never written into this repo.

## Deploy: publish the built tree

GitHub Pages serves the `gh-pages` branch at `/` in legacy branch mode. A push to `main` records source only.
After `yarn typecheck` and `yarn build`, inspect the built page at phone and desktop widths. Then fetch
`gh-pages`, add a temporary detached worktree at `o/gh-pages`, and copy `build/` into it with
`rsync -a --delete --exclude=.git build/ <worktree>/`. Confirm `CNAME` and `.nojekyll`, commit the generated
tree, and push `HEAD:gh-pages` normally. Do not use Docusaurus deploy or force-push. With other languages
online, commit their files before the build: a page's day is the day git knows. Request a Pages build with
`gh api -X POST repos/aoneahsan/trizlink-docs/pages/builds`, then verify the live page and served assets.
The domain remains `docs.trizlink.com`, with **Enforce HTTPS** on.

## DNS

`docs.trizlink.com` is a `CNAME` to `aoneahsan.github.io`. It is the only record this site needs.

## After deploy

- `curl -sI https://docs.trizlink.com | grep -i '^server:'` → `GitHub.com`. Anything else means the DNS
  moved, not that the build failed.
- Submit `https://docs.trizlink.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Verify `robots.txt`, `llms.txt`, and the JSON-LD in `view-source`.
- With counting on, open two pages and scroll, then look for both visits in Google Analytics (Realtime), Amplitude and
  Clarity. In the Google Analytics stream, Enhanced measurement needs **Page changes based on browser history events** and
  **Site search** off, because the site sends its page views itself.

## What an agent must never do here

Deploy this site to Firebase · add a `firebase.json`, `.firebaserc` or a `firebase:*` script · commit a
secret to this **public** repo · edit `docs/MANUAL-TASKS.md` (the owner ticks those, and it is deliberately
excluded from the build in `docusaurus.config.ts`).
