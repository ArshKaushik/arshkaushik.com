# arshkaushik.com

Personal portfolio for **Arsh Kaushik**, implemented from a Figma design.

## Tech stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **pnpm**
- Fonts via `next/font`: **Instrument Serif** (display) + **Geist** (UI)
- Analytics: **Microsoft Clarity** + **PostHog** (`posthog-js`, `2026-08-30` defaults snapshot) + **Vercel Web Analytics** and **Speed Insights**

## Getting started

```bash
pnpm install
pnpm dev        # dev server at http://localhost:3000
```

Other scripts:

```bash
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint       # ESLint
```

### Superset workspaces

`.superset/config.json` automates onboarding for [Superset](https://superset.sh)
worktrees: a new workspace runs `pnpm install` and copies `.env.local` from the
main checkout automatically, and its Run button launches `pnpm dev`.

## Project structure

```
src/
├── instrumentation-client.ts     # PostHog init (Next.js's client-instrumentation convention — no component needed)
├── app/                          # Routing (App Router) + global shell & styles
│   ├── layout.tsx                #   sidebar shell, fonts, theme favicons, @modal slot, Clarity
│   ├── page.tsx                  #   home page — re-exports HomeContent
│   ├── about/page.tsx            #   About page — PageColumn + AboutIntro + Footer, AboutPage JSON-LD
│   ├── experiments/page.tsx      #   Experiments page — full-width dashed card grid (its own 40px right gutter, not PageColumn)
│   ├── not-found.tsx             #   branded 404 (dashed surface card, serif "404")
│   ├── opengraph-image.png       #   the designed og:image for the root URL (static, 1200x630; /about and /resume reuse it)
│   ├── robots.ts / sitemap.ts    #   crawler rules + sitemap (home, the case studies, /experiments, /about, /resume)
│   ├── llms.txt/route.ts         #   /llms.txt — a plain-text brief of the site, for AI tools
│   ├── globals.css               #   Tailwind import, design tokens (@theme), custom utilities
│   ├── @modal/                   #   parallel-route slot for the case-study and résumé overlays
│   │   ├── default.tsx           #     slot fallback (renders nothing)
│   │   ├── (.)work/[slug]/       #     intercepts a card click → overlay over the home page
│   │   └── (.)resume/            #     intercepts a Resume click → overlay over the current page
│   ├── work/[slug]/              #   direct load / refresh / shared link — renders HomeContent
│   │                             #   dimmed behind CaseStudyOverlay, same look as the soft-nav case;
│   │                             #   + per-study opengraph-image.tsx (generated og:images ×3)
│   ├── resume/page.tsx           #   same for /resume: HomeContent behind ResumeOverlay, + metadata
│   └── bland/                    #   an unlisted page (noindex, not linked from the site, no sidebar); self-contained:
│                                 #   _components/, _content/ (copy as typed data), _lib/, its own share card
├── components/
│   ├── Clarity.tsx               #   Microsoft Clarity init (mounted once in layout.tsx)
│   ├── layout/                   #   Sidebar (≥900px column), PageNav (its Index / Experiments / About links + the dot), BottomNavPill (<900px:
│   │                             #   identity + current page + native dropdown), PageColumn (the centered 600px column + its mirrored right gutter),
│   │                             #   Overlay (the shared modal shell: focus, scroll lock, slide-up, close) + BackNav (its <900px Back pill)
│   ├── sections/                 #   Hero, CaseStudies, Footer, HomeContent (composes the three, reused by both routes above),
│   │                             #   AboutIntro (the About page's heading, paragraphs and signature)
│   ├── JsonLd.tsx                #   renders a JSON-LD <script>; the only <script> in the codebase
│   ├── ui/                       #   NavLink, Stat, CaseStudyCard, SurfaceCard (the white dashed box), DisplayHeading (40px serif h1)
│   ├── experiments/              #   ExperimentsGrid (auto-fill grid of ≥380px squares) + ExperimentCard (one dashed card, image or looping video)
│   ├── case-study/               #   CaseStudyDetail (shared card + point cards), CaseStudyOverlay (Overlay, sand reveal off)
│   ├── resume/                   #   The résumé sheet, one file per Figma layer: Resume, ResumeHeader, ResumeSection,
│   │                             #   ResumeExperience, ResumeEducation, ResumeSkills; ResumeOverlay puts it in Overlay
│   ├── motion/                   #   JavaScript-driven motion, one folder per interaction (engine + settings.ts of tunables):
│   │   └── pageNavSwitch/        #     DotEngine.ts (the sidebar page-link dot) + settings.ts (every duration, distance, curve)
│   └── effects/particleScroll/   #   Sand reveal (on for the résumé, via Overlay's particleReveal): particleScroll.tsx (React wrapper),
│                                  #   snapshot.ts (card → image via modern-screenshot), engine.ts (WebGL2 sand)
└── lib/
    ├── content.ts                # Page copy (identity, nav, hero) as data
    ├── about.ts                  # About page copy — heading + paragraphs, verbatim from Figma
    ├── resume.ts                 # Résumé copy — header, roles, education, skills, as typed data
    ├── experiments.ts            # The Experiments list — one { src, alt, cardColor? } entry per card, edited by hand
    ├── nav.ts                    # currentPageHref() — which page is active, shared by Sidebar + BottomNavPill
    ├── og-fonts.ts               # Build-time Google-Fonts fetch for the per-study og:images (satori cannot read next/font files)
    ├── structured-data.ts        # schema.org JSON-LD (Person / WebSite / CreativeWork), built from the content modules
    └── case-studies/             # Case-study content module — typed schema, one file per study

docs/                             # Deep-dive docs explaining non-trivial implementations (was learn/)
├── motion/                       #   One doc per animation / micro-interaction (pageNavSwitch.md, …)
└── assets/                       #   Screenshots and screen recordings referenced by those docs (not served to visitors)
public/                           # Static assets — all of it referenced; nothing dead is deployed
├── thumbnails/<study>.webp       #   Case-study thumbnails, 2208×1184 (home card + detail hero)
├── csAssets/<study>/             #   Per-point card illustrations, 1086×900 WebP (Figma PNG export, converted)
│                                 #   (folders for studies without assets yet hold a .gitkeep)
│                                 #   (whatIDid-assetN.webp / impact-assetN.webp)
├── experiments/*.webp            #   Experiments card assets, 996×996 lossless WebP (3× the 332px card slot)
├── about/signature.svg           #   The About page's signature (vector, exported from Figma)
├── bland/                        #   Assets for app/bland/: lossless WebP at 1x/2x/3x per section, a video, the share cover
└── icons/                        #   expand-up-down-line.svg (the bottom pill's dropdown icon, from Figma),
                                  #   close-line.svg (the enlarged-view close button on app/bland/)
next.config.ts                    # PostHog reverse-proxy rewrites (/ingest/* -> PostHog US Cloud); dev-only
                                  #   allowedDevOrigins so a phone can load the dev server (see below)
.agents/skills/                   # Project-level AI agent skills (animation/motion, UI guidance, portfolio review);
.claude/skills/                   #   symlinked into .claude/ so Claude Code picks them up
.grok/skills/                     #   pd-portfolio-review symlinked for Grok too
CLAUDE.md                         # Instructions for Claude Code in this repo (graphify, push checklist)
```

**Mental model:** `app/` = pages & routing · `components/` = reusable building blocks · `lib/` = content/data · `docs/` = write-ups.

## Notable implementation details

- **Content-driven** — page copy and case studies live in `src/lib/content.ts`, `src/lib/about.ts` and `src/lib/case-studies/` as typed data; components render from it, so adding a case study or link is a data edit, not a layout edit.
- **About page** — `/about`, reached from the sidebar's Index / Experiments / About switcher (the current page shows as active). It shares its building blocks with the home page (`PageColumn`, `SurfaceCard`, `DisplayHeading`, `Footer`), so the two pages can't drift apart visually. Desktop and mobile layouts both match the Figma design.
- **Bottom nav pill with a native dropdown** — below 900px the sidebar becomes one pill: your name (links home) plus the current page with an up/down icon. Tapping that opens the OS's own picker (the system menu on iOS) listing every sidebar link. It's a transparent native `<select>` over the designed label, so it's accessible by default; external links open in a new tab, with a same-tab fallback if a pop-up blocker refuses.
- **Experiments page** — `/experiments`, a grid of square cards (each at least 380px, reflowing to one per row on a phone) built from Figma. The content is a hand-maintained list in `src/lib/experiments.ts`: drop a file into `public/experiments/`, add an `{ src, alt }` line, and optionally a `cardColor` (white by default). Images render as `<img>`, `.mp4`/`.webm` as a muted looping video. Each card draws all four dashed lines, overlapped by 1px with its neighbours, so shared edges never double up and the last card in a row still closes; the dash pattern is anchored to each card's corner so crossings always meet. Assets are lossless WebP, pixel-identical to the PNG exports at about half the size.
- **URL-addressable case-study modal** — clicking a "Selected work" card opens the study as an overlay with its own shareable URL (`/work/<slug>`), built with Next.js parallel + intercepting routes. Full walkthrough in [`docs/case-study-modal.md`](docs/case-study-modal.md), refresh/back-button behavior in [`docs/case-study-refresh-behavior.md`](docs/case-study-refresh-behavior.md).
- **On-site résumé** — the nav's Resume link opens the résumé at `/resume` in the same overlay as a case study (one shared `Overlay` component, so both behave identically), instead of a Google Drive PDF. Two designs from one set of components: a stacked, 14px mobile layout below 900px, and the desktop "paper" sheet above it, designed at 724px and displayed at 800px with CSS `zoom` so it matches the case-study card's width while keeping its layout. The copy lives in `src/lib/resume.ts`.
- **Case-study point cards** — "What I did" and "Impact" points can render as illustrated cards instead of plain text, opt-in per section.
- **Design tokens** — colours and fonts are defined once in `globals.css` (`@theme`) and referenced everywhere.
- **Custom dashed hairlines** — the design's exact dash rhythm isn't achievable with `border-dashed`, so it's painted with a small gradient-based utility system. Walkthrough in [`docs/dashed-borders.md`](docs/dashed-borders.md).
- **Page-link dot micro-interaction** — in the sidebar, a small black dot carries the "active" black from the old page link to the new one: it drains the old link, arcs left, knocks and inks the new link, then fades. It plays on click, keyboard and back/forward, and a hover mid-trip is honoured when the trip ends. Built with the Web Animations API (transform / opacity / clip-path only, no library); every number lives in `src/components/motion/pageNavSwitch/settings.ts`. Step-by-step walkthrough with screen recordings in [`docs/motion/pageNavSwitch.md`](docs/motion/pageNavSwitch.md).
- **Spring hover interactions** — case-study cards and sidebar links animate with a spring easing sampled from Figma. Walkthrough in [`docs/case-study-card-hover.md`](docs/case-study-card-hover.md).
- **Particle sand reveal** *(experimental)* — the résumé sheet dissolves into sand below a line near the bottom of the screen and settles back into place as it scrolls up. It's an opt-in `particleReveal` switch on the shared `Overlay`. It started on the case study but was turned off there because it slowed down skimming a long study; the résumé is short enough that it clears after a little scrolling. The card is snapshotted to an image (`modern-screenshot`) and animated with WebGL2, so it doesn't depend on Chrome's experimental HTML-in-Canvas API. It's a decorative layer on top: the real card stays underneath for clicks, text selection and screen readers, and it switches off under reduced motion or without WebGL2.
- **Theme-aware favicons** — the browser tab icon switches with the OS/browser colour scheme.
- **Optimized thumbnails** — one WebP export per case study, sized to serve both the home card and the detail hero. Full story, including a Vercel request-quota incident this solved, in [`docs/vercel-isr-quota.md`](docs/vercel-isr-quota.md).
- **Social-share ready** — Open Graph/Twitter metadata, a designed static share card for the home page, and generated per-study share cards.
- **Machine-readable for AI** — schema.org JSON-LD (Person, WebSite, a CreativeWork per study, an AboutPage for `/about`) and a `/llms.txt` brief that includes the About text make the site legible to AI tools, not just search engines. Full write-up in [`docs/machine-readable-portfolio.md`](docs/machine-readable-portfolio.md).
- **Accessibility hardened** — real focus trap on the case-study and résumé dialogs, correct heading outline, keyboard-safe backdrop close, clean back-button history, branded 404.
- **Fully responsive, three tiers** — see [Responsive design](#responsive-design) below.
- **Analytics run production-only** — Clarity and PostHog no-op under `pnpm dev`, so local testing never pollutes real visitor data.

## Responsive design

Built and verified as three separate phases against Figma references at each width — the design changes mechanism, not just size, at each tier.

| Width | What changes |
|---|---|
| **≥900px** | True desktop: fixed sidebar alongside a centered content column |
| **600–900px** | Sidebar becomes the bottom pill (identity + current page + native dropdown, max 520px wide); content goes full-bleed |
| **<600px** | Same pill at screen width minus 72px (tightening below 368px so it never overflows); case-study cards and the detail view switch to auto-height layouts |

## Status

**Live at [arshkaushik.com](https://arshkaushik.com)** — deployed on Vercel (DNS via Cloudflare), fully responsive across all three breakpoint tiers, with Clarity + PostHog analytics running in production.

On `main`: the on-site résumé at `/resume` (desktop + mobile) on a shared `Overlay`, the sidebar page switcher, the About page (desktop + mobile) and its machine-readable layer, the redesigned bottom nav pill, Vercel Speed Insights, a Twitter / X nav link (also in the schema.org `sameAs` profiles), and the sand reveal on the résumé.

**On `v1.6-experimentsRoute`:** the Experiments page (`/experiments`) with its first 12 experiments, the sidebar's first link renamed to "Index", and the centring gutter moved from the root layout into `PageColumn` so a page can opt out of it. Not on `main` or the live site yet.

**On `v1.6.1-blandAI`:** an unlisted page at `app/bland/` (kept out of the sitemap, `llms.txt` and search results; the Sidebar hides itself there). Card visuals load 1x/2x by screen density and open a sharper 3x view on click; the Generative work video ships as MP4 with a WebM fallback and recovers if a phone refuses to replay it. Not on `main` or the live site yet.

**On `v2.0-structuralRefinement`:** the sidebar page-link dot micro-interaction, a new `src/components/motion/` home for JavaScript-driven motion (engine + tunable settings per interaction), and `learn/` renamed to `docs/` with a `docs/motion/` section. Not on `main` or the live site yet.

**Testing on a phone:** run `pnpm dev`, put the phone on the same Wi-Fi and open `http://Arsh-Nimbus-3.local:<port>` (the Mac's Bonjour name) or the "Network" IP address `pnpm dev` prints. Both are allowed via `allowedDevOrigins` in `next.config.ts`; without that, pages load but in-app navigation silently does nothing.

## Docs

The [`docs/`](docs/) folder documents the trickier pieces line-by-line — the reasoning behind the code and, where relevant, the debugging story:

- [`docs/dashed-borders.md`](docs/dashed-borders.md) — the dashed-hairline system and the bug behind it.
- [`docs/case-study-card-hover.md`](docs/case-study-card-hover.md) — the spring-based hover reveal.
- [`docs/case-study-modal.md`](docs/case-study-modal.md) — the URL-addressable case-study overlay.
- [`docs/focus-visible-outline.md`](docs/focus-visible-outline.md) — a focus-ring bug and its fix.
- [`docs/machine-readable-portfolio.md`](docs/machine-readable-portfolio.md) — making the site legible to AI tools (Part 3 covers the About page).
- [`docs/vercel-isr-quota.md`](docs/vercel-isr-quota.md) — how a low-traffic portfolio burned 75% of a request quota, and the fix.
- [`docs/svg-thumbnail-blur.md`](docs/svg-thumbnail-blur.md) — *(superseded)* the thumbnail-blur investigation that preceded the current approach.
- [`docs/inline-svg-thumbnails-explained.md`](docs/inline-svg-thumbnails-explained.md) — *(superseded)* a walkthrough of the earlier inline-SVG thumbnail implementation.
- [`docs/case-study-refresh-behavior.md`](docs/case-study-refresh-behavior.md) — the case-study refresh/back-button bug and its fix.
- [`docs/motion/pageNavSwitch.md`](docs/motion/pageNavSwitch.md) — the sidebar page-link dot, step by step: timing, when it plays, how it's built, how to tune it (with screen recordings).
