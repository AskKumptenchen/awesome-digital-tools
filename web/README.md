# Awesome Digital Tools — Next.js site

The Next.js (App Router, static export) front end for the catalogue. It reads the generated
data from `../website/`, `../collections/`, `../comparisons/` and `../docs/` through
`scripts/sync-data.mjs`; nothing here is a second source of truth.

```bash
npm install
npm run dev        # syncs data, then next dev on :3210
npm run build      # syncs data, then next build -> out/
npm run build:pages # same, built for the /awesome-digital-tools/ subpath
npm run typecheck
```

`npm run dev` / `npm run build` call `node scripts/sync-data.mjs` first, so a data change in the
Python pipeline shows up without copying files by hand. `src/data/`, `src/fonts/` and `public/`
are generated and git-ignored.

## Routes

| Route | Source |
| --- | --- |
| `/` | home: hero, stats, recently added, categories, collections/comparisons |
| `/tools` | client search + filters (q, category, pricing, flag) over `search-index.json`, URL-synced |
| `/tools/[id]` | one listing: facts, listing record, limitations, capabilities, README (open-source repos), related rows, verification panel |
| `/categories`, `/categories/[slug]` | taxonomy pages (same >=3-tools rule as `scripts/build_site.py`) |
| `/collections`, `/collections/[slug]` | curated shortlists |
| `/comparisons`, `/comparisons/[slug]` | side-by-side fact tables |
| `/recent`, `/data`, `/contribute`, `/embed` | as on the Python-built site |
| `/docs`, `/docs/[slug]` | repo markdown rendered at build time (`src/lib/markdown.ts`) |
| `/about` | editorial page: the idea, the record, the process, what is refused, who runs it |
| `/legal`, `/legal/[slug]` | privacy, terms, licensing, accessibility — structured content in `src/lib/legal.ts`, sticky TOC with scroll-spy |
| `/sitemap.xml` | generated from the same data (`src/app/sitemap.ts`) |

Old `.html` URLs (`tools/act.html`) are not emitted; the new canonical shape is `/tools/act/`
(`trailingSlash: true`). Redirects would belong in the deploy layer if old links must keep working.

## Reusable pieces

- `src/components/site-header.tsx` — sticky translucent header, `next/link` nav with active state,
  animated mobile sheet (portal + scrim, Escape/scroll-lock), `ThemeToggle`.
- `src/components/theme-toggle.tsx` — theme flip with a circular View Transition wipe, persisted in
  `localStorage`, pre-paint script so there is no flash.
- `src/components/tool-row.tsx` + `ToolRows` — the listing row (grid areas, hover rail, status pill).
- `src/components/tool-list.tsx` — client filter/search list, URL-synced, rows animate on mount.
- `src/components/hero.tsx` — home hero with CSS stagger entrance and search form -> `/tools?q=`.
- `src/components/stat-band.tsx` — count-up stats (SSR prints the final number, animates in view).
- `src/components/reveal.tsx` — `Reveal` / `Stagger` / `RevealItem`, IntersectionObserver reveal that
  only hides elements *below the fold* after hydration (content stays visible in HTML and without JS).
- `src/components/ui.tsx` — `StatusPill`, `Tag`, `MoreLink`, `Breadcrumbs`, `Callout`, `PageHeader`,
  `SectionHead`.
- `src/components/category-card.tsx`, `scroll-progress.tsx`, `embed-widget.tsx`.
- `src/components/legal-article.tsx`, `legal-toc.tsx` — legal page shell, inline `**bold**`/`` `code` ``/`[link](href)`
  renderer, sticky desktop TOC with active-section scroll-spy and a mobile `<details>` disclosure.
- `src/components/readme.tsx` — safe README renderer for open-source tool pages.
- Bento building blocks live in `globals.css`: `.bento` (12-col), `.bento-cell` + `.span-3/4/5/7/8`,
  `.bento-cell--tint`, `.bento-cell--ink`, `.bento-head`, `.bento-overline`, `.bento-flat-list`.

## READMEs on tool pages

`scripts/sync-data.mjs` fetches `README.md` for every open-source listing with a GitHub repository
(`raw.githubusercontent.com/<owner>/<repo>/HEAD/README.md`, cached in `src/data/readmes.json` for 7
days; `ADT_SKIP_README=1` reuses the cache without network). `src/components/readme.tsx` renders
it with `react-markdown` + `remark-gfm`: raw HTML is skipped, images are dropped (no third-party
requests), GitHub alerts (`> [!TIP]`) become styled callouts, and relative links are rewritten to
the project's GitHub repository so they never point at this site.

## Art direction (editorial / luxury)

- Masthead: hairline utility strip (`Independent · CC0 data` / `No paid placement · No sponsors`), serif
  wordmark with `Issue 2026`, tracked uppercase nav, pill actions.
- Tokens: warm paper + film grain (`--gold-line`, `--hairline`, `--paper-glow`, `--lux-shadow`, `.grain`),
  gold hairline accents, italic gold display accents, tabular numerals for counts and dates.
- Section heads carry a mono numeral badge (`01`, `02` via CSS counters on `.block`) and a short gold rule.
- Home is a bento field: recently added (7) + standards (5); categories in 7+5, 5+4+3, 4+4+4 spans
  (largest category leads); collections (7) + comparisons (5); contribute inverted plate (8) + agents (4).
- Tags and status pills are tracked uppercase labels; facts on tool pages are a ruled ledger with an
  added `Listing record` block (id, dates, submitter, verification, source JSON link).

## Motion rules

- Everything that changes on load is a CSS animation (`.enter`, `.page-enter`, `.row-enter` in
  `globals.css`) so the server HTML never ships `opacity: 0` inline styles.
- Scroll reveals are progressive: `Reveal` marks off-screen elements `data-reveal="pending"` after
  hydration and releases them with a transition when they enter the viewport.
- `prefers-reduced-motion: reduce` removes all of it (CSS media query + `MotionConfig reducedMotion="user"`).
- Hover/tap feedback is CSS transitions (row rail, underline draw, card lift, arrow slide).

## Deploying

The static export lives in `out/`. For GitHub Pages under `/awesome-digital-tools/`:

```bash
NEXT_PUBLIC_BASE_PATH=/awesome-digital-tools npm run build
```

`next.config.mjs` reads `NEXT_PUBLIC_BASE_PATH` for `basePath`; public assets (catalog downloads,
fonts, og.png, widget.js) are referenced through `asset()` in `src/lib/site.ts`.
