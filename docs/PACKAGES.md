# Packages — trizlink-docs

**Last Updated:** 2027-01-01. Internal record: excluded from the site by `exclude` in
`docusaurus.config.ts`.

| Package | Range | Kind |
|---|---|---|
| `@docusaurus/core` | ^3.10.2 | dependencies |
| `@docusaurus/preset-classic` | ^3.10.2 | dependencies |
| `@docusaurus/theme-mermaid` | ^3.10.2 | dependencies |
| `@mdx-js/react` | ^3.2.0 | dependencies |
| `clsx` | ^2.1.1 | dependencies |
| `prism-react-renderer` | ^2.4.1 | dependencies |
| `react` | ^19.3.1 | dependencies |
| `react-dom` | ^19.3.1 | dependencies |
| `react-aria-components` | ^1.23.0 | dependencies |
| `@docusaurus/module-type-aliases` | ^3.10.2 | devDependencies |
| `@docusaurus/types` | ^3.10.2 | devDependencies |
| `@types/node` | ^26.6.12 | devDependencies |
| `@types/react` | ^19.3.4 | devDependencies |
| `typescript` | ~7.1.2 | devDependencies |

## 2027-01-01: every package at its latest

- **`package.json`:** 1 updated; no majors.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- `resolutions`, six of them: `rtlcss` stays on 4.5, because Docusaurus 3.10 skips 4.6 without a word and an Arabic or Urdu page would lose its mirroring; the other five take fixed versions of packages that run in the build only. Take `rtlcss` out when Docusaurus or rtlcss releases and a page in Urdu still mirrors.
- Left open in the audit: `parse5`, `css-what`, `domutils` and `whatwg-encoding` under `cheerio`, and `html-minifier-terser`. No safe version exists; they read only our own pages, in the build.
- This section replaces older notes below that say otherwise.

## 2026-12-22 — React Aria for the product list

- `react-aria-components` 1.23.0, the latest stable release on 22 December 2026, supplies the radio group that switches
  `/ecosystem` between cards, a list and a table (`src/components/ecosystem/EcosystemViews.tsx`), the same primitive
  trizlink.com uses for the same control. No other component library came with it; every pixel is the docs' own CSS.
- `yarn explain peer-requirements` lists 32 unmet peer entries, all inside Docusaurus's bundler and Algolia's
  autocomplete graph and all present before this addition; none names React Aria.

## 2026-12-03 — dependency currency

- Node 26.14.0, Yarn 4.19.0 and both type packages are current. Docusaurus 3.10.2 and TypeScript 7.0.2 remain the latest stable direct releases in the registry check. `yarn install --immutable`, `yarn typecheck`, `yarn build` and the SEO contract pass.
- The build rejects a generated JavaScript bundle containing this machine's absolute site path; a planted path was rejected. Internal `docs/features/**/00-*.md` plans are excluded from the public build and sitemap. No source maps or machine path prefixes were found in the output.
- Yarn still reports peer metadata warnings inside Docusaurus and Algolia's transitive graph. `yarn explain peer-requirements` names no missing direct Trizlink peer. Recheck on the next Docusaurus or Algolia release; do not suppress package or source errors to hide them.
- A recursive audit found 72 high/critical advisory entries in the previous lockfile. `yarn up -R '*'` refreshed compatible transitive versions and reduced that count to 27 (24 high, 3 critical). The remaining four packages are upstream constrained: `serialize-javascript` 6 through `copy-webpack-plugin` 11, `tinypool` 1 through Docusaurus 3.10.2, `websocket-driver` 0.7 through SockJS 0.3, and `tar` 7 through `node-gyp` 13 (optional `fsevents` on macOS). The available fixed releases cross the versions their consumers declare. Recheck at the next upstream release; do not force unsupported majors into those consumers. These packages run in build or development tooling, not the static Pages runtime.

## 2026-11-16 — Node 26.13.1 fleet pass

- `.nvmrc` 22 → 26.13.1; `engines.node` `>=18.0.0` → `>=26.13.1`; `@types/node` 26.6.6.
- **TypeScript 6 → 7.0.2 (major).** This site has no typescript-eslint and no Capacitor CLI, so the fleet TypeScript 7
  pin does not apply. `@docusaurus/tsconfig` set the `baseUrl` TypeScript 7 removed, so the package is gone and
  `tsconfig.json` carries its options itself, minus `baseUrl` and `ignoreDeprecations`; the relative `@site/*` path still
  resolves. A planted type error in `src/` fails `yarn typecheck`.

## Workaround — `NODE_OPTIONS=--no-experimental-webstorage` in `build`

- **Why:** on Node 26, Docusaurus 3.10's SSG renderer loads through the `eval` package, which copies every global; reading
  Node's experimental `localStorage` getter prints an `ExperimentalWarning`. The build must print zero warnings. The flag
  removes that global; the docs never use it at build time.
- **Re-check when:** Docusaurus is upgraded, or Node's web storage leaves experimental status.
- **Remove:** drop the prefix from `build`, run `yarn build`, and confirm no `ExperimentalWarning` line.
