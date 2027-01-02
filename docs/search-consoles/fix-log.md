# Search-console fix log — trizlink-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts`. The audit session retests with the commands under **Retest**.

## Lighter first load · 2026-12-23

Status: pending deploy.

SEO-34, blocking time on the home page. Most of the first layout went on waiting for the font of each text size on a very long page. The lower blocks now wait: they are laid out in turns, in idle moments after the page has loaded, and a press on a section link lays out the rest first, so it lands on its heading. Pushed, not published

## Lighter first load · 2026-12-23

Status: pending deploy.

SEO-34, the blocking time. Code samples stay as served while a page starts; their buttons come alive one by one after the first touch, key or wheel turn, or after 8 seconds, and at once under the mouse (`src/theme/CodeBlock/`). Clarity no longer counts a scroll the page makes itself as a reader's (`src/clientModules/analytics.ts`). Pushed, not published: this site holds pages for features that are not live yet.

## Lighter first load · 2026-12-23

Status: pending deploy.

SEO-33 and SEO-34, the speed checks. The home page's start-up script goes from 557,005 to 473,453 bytes: React sits in its own file, the code highlighter loads with the first code block, and links on screen are fetched one at a time. Long pages lay out their lower blocks as they come near, and a section link lays out the whole page first so it lands on its heading. Text links are underlined and the light code colours reach 4.5:1. Pushed only: this branch also holds pages about features that aren't live yet.

## Rival facts read again, and the link law on Markdown links · 2026-12-22 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: live since 2026-12-22 (`gh-pages` 2e45c99, built from `main` dc00c1e). The served bundle `main.2750ff1f.js` equals the local build; eight pages rendered at 1440 and 390 with their own headings and no console errors. IndexNow answered 200 for 39 addresses.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| Content · eight guides on 7 November facts | n/a | TinyURL, BL.INK, Switchy, Taplink, Lnk.Bio, Bio.link, Hopp and Zoho Social would not open on 20 December, so their guides still showed facts read on 7 November | All 37 read again on 22 December in the automation browser, the two that block a headless browser in a visible window; tables regenerated from the app's `competitors.json` (`docs/compare/*.md`). Changed: Rebrandly's prices rose; Taplink's depend on the visitor's country; BL.INK is now sold as Loftware Digital Link; Hopp moved to hopp.co; Zoho Social no longer names a bio page; TinyURL shows a free plan; Switchy's Enterprise limits; Cuttly, Carrd and Publer sources moved | the app's `src/content/compare/competitors-contract.test.ts` | live 2026-12-22 |
| Links · other sites' pages followed | n/a | A bare `www.bl.ink` in the BL.INK guide became a followed link, and the Standard Webhooks link on `/developers/webhooks` shipped without `nofollow` | `src/lib/link-policy.ts` holds the web app's rule; `src/theme/MDXComponents/A` applies it to every Markdown link | `yarn seo:contract` fails on any built anchor whose `rel` breaks the rule; seen failing on the three old links and on two planted ones | live 2026-12-22 |

Retest: open `/compare/rebrandly/` and expect "as of 22 December 2026" and "$11 a month"; open `/developers/webhooks/` and expect the Standard Webhooks link to carry `nofollow`.

## The docs measured against the fleet checklist · 2026-12-20 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: live since 2026-12-20. Every address answers 200, the live checklist leaves one point open (main-thread time on the home page) and IndexNow answered 200.
The checklist read 85 pages and found 21 open points. `seo/project.seo.json` holds the facts it compares the pages with;
`seo/finish.mjs` runs inside `yarn build`, before `yarn seo:contract`.

| What was wrong | What changed | Where |
|---|---|---|
| The home page had 490 words, no steps, no questions and no price | Start here, guides, what it costs and five questions, with the one-sentence definition first | `src/pages/index.tsx` |
| No list of the other Zaions products, and nobody named as the developer | `/ecosystem/`, `/about-developer/`, and a row of products above the footer | `src/pages/`, `src/components/` |
| 19 search titles too short or too long, 63 descriptions outside 140 to 160 characters | Rewritten. `title_meta` in front matter sets a search title apart from the page heading | `docs/**`, `src/theme/DocItem/Metadata/` |
| Nine moving guides and the API page were thin | One more useful step in each guide; the API page now has uses, a first call and its limits | `docs/compare/`, `docs/features/api-access.md` |
| Two FAQ answers said a QR code can't be downloaded. It can, as PNG or SVG | Corrected | `docs/guides/faq.md`, `docs/features/qr-codes.md` |
| The 404 page allowed indexing; no article data, `llms-full.txt`, touch icon, manifest or `security.txt` | Added at build time | `seo/finish.mjs` |

**Pending:** eight guides still carry 7 November facts, because those sites would not open on 20 December.

## Moving guides checked again, and footer link contrast · 2026-12-20 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: live since 2026-12-20, commit `640069d`, gh-pages `19089161`. Seen at 1440 and 390; live pages match the build; IndexNow 200.
`yarn typecheck` passes; no build was run in this pass.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| Content · rival facts 43 days old | n/a | All 37 guides under `/compare` carried facts read on 2026-11-07 | 29 guides re-read on each vendor's own page and dated 20 December 2026 (`docs/compare/*.md`). Changed: Dub ($90 and $300 a month, were not readable), Komi (Pro $16 a month on annual billing), Mixpost (hosted plans from $29 a month), Hootsuite (new Essentials at $69 a user), Buffer (Start Page being retired), Pillar (monthly prices added). Eight guides keep 7 November 2026 and say why above their tables: TinyURL, BL.INK, Switchy, Taplink, Lnk.Bio, Bio.link, Hopp, Zoho Social | none added | live 2026-12-20 |
| Accessibility · footer link contrast | n/a | Footer links and the copyright line were `rgb(99, 102, 241)` on the footer slate `#303846`, 2.6:1, in both themes | `src/css/custom.css`: `.footer--dark` sets `--ifm-footer-link-color: #a5b4fc` (5.9:1) and `--ifm-footer-link-hover-color: #c7d2fe` (7.9:1), lighter steps of the same indigo | none added | live 2026-12-20 |

Retest: open any page, read the computed colour of `.footer__link-item`, expect `rgb(165, 180, 252)`; open `/compare/dub/` and expect "as of 20 December 2026" and "$90 a month".

## trizlink-docs#1 — AEO structured data gaps · 2026-11-27 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: live-verified, google-pending (commit `37bb45e`, gh-pages `edb4227`, IndexNow 200): FAQPage on both FAQ pages in the
raw HTML; `/guides/faq` → 301 `/guides/faq/`; 0 unslashed sitemap URLs. `yarn build` (zero warnings) ends with `yarn seo:contract`
(`src/plugins/seo-contract.mts`), which failed on a planted noindex on `/guides/faq/`, then passed. Rendered
`/guides/faq/` at 1440.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| AEO · FAQ without FAQPage | P30 | `/guides/faq` (34 questions, `###` under `##` topics) and `/white-label/faq` (8 questions at `##`) had no FAQPage | `src/plugins/faq-schema.ts` reads every question heading (the level per page, ending in `?`) and its answer off the BUILT page and writes FAQPage into its head (from clearhire-docs, made level-aware) | build fails if a FAQ page yields no question; JSON-LD must parse | see Retest |
| found · slashed URLs 404 | P26 | `trailingSlash: false`; `/guides/faq/` → 404 on 2026-11-27 | `docusaurus.config.ts` `trailingSlash: true`; the blog-index lastmod and ignore patterns accept the slashed form | fails on any `x.html` page, unslashed canonical or sitemap URL | see Retest |

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Rich Results validation | console | daily audit / owner | Rich Results Test on both FAQ pages |

### Retest

```bash
H=https://docs.trizlink.com
for p in /guides/faq /guides/faq/ /white-label/faq/; do printf '%s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$H$p")"; done
curl -s "$H/guides/faq/" | grep -c '"@type":"FAQPage"'; curl -s "$H/white-label/faq/" | grep -c '"@type":"FAQPage"'
curl -s "$H/sitemap.xml" | grep -oE '<loc>[^<]*</loc>' | grep -vc '/</loc>'   # 0
```

### 2026-12-20 · seo-submit · docs

- IndexNow: 87 addresses, 200
- Google sitemap: sc-domain:docs.trizlink.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-21 · seo-submit · docs

- IndexNow: 88 addresses, 200
- Google sitemap: sc-domain:docs.trizlink.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: 122 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:docs.trizlink.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:trizlink.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:trizlink.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-01 · seo-submit · docs

- IndexNow: 95 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-02 · seo-submit · docs

- IndexNow: 3 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-02 · seo-submit · docs

- IndexNow: 7 new or changed addresses in groups of 100, 200
- Google sitemap: not sent, no service account
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
