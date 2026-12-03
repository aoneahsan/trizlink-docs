# Trizlink docs dependency currency — December 2026

## Scope and state

This public Docusaurus repository on `main` serves `https://docs.trizlink.com` from `gh-pages`. The app and root kit have separate owners. The current site uses Node 26.13.1, Yarn 4.18.1, Docusaurus 3.10.2 and TypeScript 7.0.2. The stable registry proposes patch updates to `@types/node` and `@types/react`; Docusaurus and TypeScript are already at their latest stable releases. The pass does not alter page words, URLs, schema, secrets, app code or the Android release.

## Implementation order

1. Read the docs and parent guides, the package inventory, current config/plugin, the package blocker ledger and the Docusaurus Pages procedure. Save this plan and tracker before source edits.
2. Set `.nvmrc`, `engines.node` and `packageManager` to Node 26.14.0 and Yarn 4.19.0. Refresh direct stable package ranges in `package.json` and the Yarn lockfile. Preserve the working TypeScript 7 gate; this site has no TypeScript ESLint or Capacitor compiler dependency.
3. Add the required emitted-bundle local-path guard to `src/plugins/discoveryFeed.ts` using its existing `postBuild`, without embedding the source folder in site config. Keep `docusaurus.config.ts` on GitHub Pages, `trailingSlash: true` and strict link behavior. Update `docs/PACKAGES.md` and the mirrored guide pair with the exact versions and proof.
4. Run immutable install, `yarn typecheck`, `yarn build`, and the existing SEO contract; verify no source maps, machine paths, secret files, broken links or warnings. Plant a local-path defect, watch the guard reject it, restore it and rebuild. Serve the exact `build/` output at the registered port, inspect home and key docs routes at 390 and 1440 CSS pixels, and compare with the current site.
5. Commit and push source on `main`. Publish the verified `build/` to `gh-pages` via an ordinary fast-forward push, request the Pages build, then verify live routes and byte-identical HTML, entry JS, feed and sitemap. Main session owns the release.

## Edge cases and security

The public repo must never track env values, credentials or local owner-skill copies. `docs/MANUAL-TASKS.md`, internal package and story records remain excluded from published docs. GitHub Pages must retain `static/CNAME` and `.nojekyll`. Keep local-path checking scoped to generated JavaScript and both slash forms of the current site directory. A failed dependency fetch or Pages build leaves the previous live branch serving; do not force-push.

## Success and rollback

Success is a clean immutable install, strict type/build/SEO gates, a witnessed local-path guard failure, visible local and live browser renders at phone and desktop widths, matching built/live assets, and synchronized `main` and `gh-pages` branches. If live verification fails, restore the previous verified Pages tree in a new forward commit and fix the source before another deployment. No database migration, Edge Function or OTA action belongs here.
