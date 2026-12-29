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
│   ├── experiments/page.tsx      #   Experiments page — full-width card grid (its own 40px right gutter, not PageColumn)
│   ├── not-found.tsx             #   branded 404 (card-surface card, serif "404")
│   ├── opengraph-image.png       #   the designed og:image for the root URL (static, 1200x630; /about, /experiments and /resume reuse it)
│   ├── robots.ts / sitemap.ts    #   crawler rules + sitemap (home, the case studies, /experiments, /about, /resume)
│   ├── llms.txt/route.ts         #   /llms.txt — a plain-text brief of the site, for AI tools
│   ├── globals.css               #   Tailwind import, design tokens (@theme), base rules, custom utilities (card-surface, squircle-*, …)
│   ├── @modal/                   #   parallel-route slot for the résumé overlay
│   │   ├── default.tsx           #     slot fallback (renders nothing)
│   │   └── (.)resume/            #     intercepts a Resume click → overlay over the current page
│   ├── work/[slug]/              #   a case study page: PageColumn + CaseStudyDetail + Footer, prebuilt for each study,
│   │                             #   + per-study opengraph-image.tsx (generated og:images ×3, same layout as the root one)
│   ├── resume/page.tsx           #   direct load / refresh / shared link to /resume: HomeContent behind ResumeOverlay, + metadata
│   └── bland/                    #   an unlisted page (noindex, not linked from the site, no sidebar); self-contained:
│                                 #   _components/, _content/ (copy as typed data), _lib/, its own share card
├── components/
│   ├── Clarity.tsx               #   Microsoft Clarity init (mounted once in layout.tsx)
│   ├── layout/                   #   Sidebar (≥900px column), PageNav (its Index / Experiments / About links + the dot), BottomNavPill (<900px:
│   │                             #   identity + current page + native dropdown), PageColumn (the centered 600px column + its mirrored right gutter),
│   │                             #   Overlay (the résumé's modal shell: focus, scroll lock, slide-up, close), BackNav (the <900px Back pill
│   │                             #   on the résumé and on case study pages)
│   ├── sections/                 #   Hero, CaseStudies, Footer, HomeContent (composes the three; / and /resume render it),
│   │                             #   AboutIntro (the About page's heading, paragraphs and signature)
│   ├── JsonLd.tsx                #   renders a JSON-LD <script>; the only <script> in the codebase
│   ├── ui/                       #   NavLink, Stat, CaseStudyCard (a home card), CardStrip (a sideways-scrolling row of cards that snaps
│   │                             #   to the column, with its heading and ScrollButtons: chevrons that move it a card at a time),
│   │                             #   DisplayHeading (40px serif h1)
│   ├── experiments/              #   ExperimentsGrid (auto-fill grid of ≥380px squares) + ExperimentCard (one square card, image or looping video)
│   ├── case-study/               #   CaseStudyDetail (the study: hero, details, sections, and the What I did / Impact point cards),
│   │                             #   AddonAsset + AddonSequence + AddonVideo (images, videos and GIF-like image sequences between sections)
│   ├── sound/                    #   click.ts: the soft click on the sidebar page links, synthesised with Web Audio (no sound file)
│   ├── resume/                   #   The résumé sheet, one file per Figma layer: Resume, ResumeHeader, ResumeSection,
│   │                             #   ResumeExperience, ResumeEducation, ResumeSkills; ResumeOverlay puts it in Overlay
│   ├── motion/                   #   JavaScript-driven motion, one folder per interaction (engine + settings.ts of tunables):
│   │   └── pageNavSwitch/        #     DotEngine.ts (the sidebar page-link dot) + settings.ts (every duration, distance, curve)
│   └── effects/                  #   Visual effects, one folder each:
│       ├── particleScroll/       #     Sand reveal (on for the résumé, via Overlay's particleReveal): particleScroll.tsx (React wrapper),
│       │                         #     snapshot.ts (card → image via modern-screenshot), engine.ts (WebGL2 sand)
│       └── sidebarFade/          #     The sidebar's fading fill + blur: sidebarFade.tsx + settings.ts (fill stops, blur, mask)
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
├── thumbnails/<study>.webp       #   Case-study thumbnails for the home cards, 3280×1892 lossless WebP (4× the 820×473 slot)
├── csAssets/<study>/             #   Point card images in whatIDid/ and impact/, named after each card,
│                                 #   1920×1600 lossless WebP (4× the 480×400 slot); add-on assets in addon-assets/,
│                                 #   3760×2480 lossless WebP (4× the 940×620 slot); add-on videos are 1880×1240 H.264 MP4
│                                 #   with a 3760×2480 poster, one folder per video (e.g. versionManagement/demo/)
├── experiments/*.webp            #   Experiments card assets, 996×996 lossless WebP (exported before the 4× rule)
├── about/signature.svg           #   The About page's signature (vector, exported from Figma)
├── bland/                        #   Assets for app/bland/: lossless WebP at 1x/2x/3x per section, a video, the share cover
└── icons/                        #   expand-up-down-line.svg (the bottom pill's dropdown icon, from Figma),
                                  #   close-line.svg (the enlarged-view close button on app/bland/)
next.config.ts                    # PostHog reverse-proxy rewrites (/ingest/* -> PostHog US Cloud); dev-only
                                  #   allowedDevOrigins so a phone can load the dev server (see below)
.agents/skills/                   # Project-level AI agent skills (animation/motion, UI guidance and fixes, canvases,
                                  #   taste/references, product photos and films, portfolio review, graphify, UI redline
                                  #   walkthroughs); Codex reads them from here
.claude/skills/                   #   mostly symlinked into .claude/ so Claude Code picks them up (ui-redline-walkthrough is a copy)
.grok/skills/                     #   pd-portfolio-review symlinked for Grok too
AGENTS.md                         # Instructions for any AI coding agent in this repo (graphify, push checklist, 4× image assets,
                                  #   reuse over repetition, working style, dev server, /bland isolation); Codex reads it directly
CLAUDE.md                         # Just `@AGENTS.md`, so Claude Code follows the same instructions
TODO.md                           # The one list of deferred and open work: numbered tables by area, with status and dates
.codex/config.toml                # Codex settings for this project: the Playwright MCP server
```

**Mental model:** `app/` = pages & routing · `components/` = reusable building blocks · `lib/` = content/data · `docs/` = write-ups.

## Notable implementation details

- **Content-driven** — page copy and case studies live in `src/lib/content.ts`, `src/lib/about.ts` and `src/lib/case-studies/` as typed data; components render from it, so adding a case study or link is a data edit, not a layout edit.
- **About page** — `/about`, reached from the sidebar's Index / Experiments / About switcher (the current page shows as active). It shares its building blocks with the home page (`PageColumn`, `DisplayHeading`, `Footer`), so the two pages can't drift apart visually. Desktop and mobile layouts both match the Figma design.
- **Bottom nav pill with a native dropdown** — below 900px the sidebar becomes one pill: your name (links home) plus the current page with an up/down icon. Tapping that opens the OS's own picker (the system menu on iOS) listing every sidebar link. It's a transparent native `<select>` over the designed label, so it's accessible by default; external links open in a new tab, with a same-tab fallback if a pop-up blocker refuses.
- **Experiments page** — `/experiments`, a grid of square cards 16px apart (each at least 380px, reflowing to one per row on a phone) built from Figma. The content is a hand-maintained list in `src/lib/experiments.ts`: drop a file into `public/experiments/`, add an `{ src, alt }` line, and optionally a `cardColor` (white by default). Images render as `<img>`, `.mp4`/`.webm` as a muted looping video. Each card is a `card-surface` (see below) with its image 24px inside, its corners smoothed to match. Assets are lossless WebP, pixel-identical to the PNG exports at about half the size.
- **Case study pages** — each study is a normal page at `/work/<slug>`, prebuilt at deploy time, in the same 600px column as Home and About, so a card click, a refresh and a shared link all land on the same page. (It used to open as a modal over the home page; see the superseded docs below.) "What I did" and "Impact" become a row of cards once every point in the section has an image, and stay plain text until then. The row scrolls sideways: from 900px it reaches under the sidebar, so cards fade out beneath the sidebar's gradient and blur instead of being cut at its edge, each one snaps to the column's left edge, and the last one ends on the column's right edge. The row takes keyboard focus, so arrow keys scroll it too, and with a mouse or trackpad two chevron buttons on its heading move it one card at a time (grey at either end; hidden on touch screens, where swiping does the job).
- **Add-on assets** — a study can show extra visuals between any two sections: an image, a muted looping video, or a sequence of images played in turn like a GIF. Each entry in a study's `addons` list names the section it sits below (`after: "hero"`, `"whatIDid"`…); several with the same `after` stack in list order. They're 940×620 at most, centred on the column and reaching past it on wide screens, column width on phones. Add-ons right after the hero load straight away; the rest load as they near the screen. A video can hold on its last frame between loops (`loopDelayMs`, 2s on the command line study's two version management videos). Browsers only pause off-screen videos they started themselves, so `AddonVideo` pauses and resumes these itself: off screen, in another tab or app, and after Back restores the page (Safari otherwise left them frozen).
- **Sidebar click sound** — the sidebar's page links play a quiet, soft mechanical click on desktop. It's synthesised in the browser with Web Audio (a short filtered noise burst, recreating Kenney's CC0 `mouseclick1.ogg`), so there's no sound file to load; every value lives in `src/components/sound/click.ts`. Not on phones yet.
- **On-site résumé** — the nav's Resume link opens the résumé at `/resume` as an overlay over the current page (`Overlay`), instead of a Google Drive PDF; a refresh or shared link shows it over the home page. Two designs from one set of components: a stacked, 14px mobile layout below 900px, and the desktop "paper" sheet above it, designed at 724px and displayed at 800px with CSS `zoom` so it keeps its layout. The copy lives in `src/lib/resume.ts`.
- **Design tokens** — colours, fonts and the sidebar's width (`--sidebar-w`, read by the sidebar, the card row and the right gutter) are defined once in `globals.css` (`@theme`) and referenced everywhere.
- **Sidebar fade** — the sidebar's grey fill fades out to the right (Figma's gradient, with its tail eased so it doesn't leave a line over dark images), with a blur behind it standing in for Figma's progressive blur: CSS can't vary blur strength, so one 4px blur is faded out by a mask. Every value lives in `src/components/effects/sidebarFade/settings.ts`.
- **Card surfaces with smoothed corners** — one `card-surface` utility styles every card (home, case-study points, Experiments): white fill, a 1px #eee edge drawn as an inside outline (it takes no space and runs over edge-to-edge images, like Figma's inside stroke), 12px corners and the clip. On keyboard focus the edge gives way to the browser's focus ring. Figma smooths the corners by 60%; CSS has no such setting, so `corner-shape: superellipse()` with a slightly larger radius stands in, both values fitted against Figma's own curve at 4×. Browsers without `corner-shape` (Safari and Firefox, for now) draw plain rounded corners.
- **Hairline edges** — the bottom nav pill, the Back pill and the skip link use `hairline-edge`: the cards' 1px #eee edge drawn as an inside outline, which switches to the browser's focus ring on keyboard focus, with 8px smoothed corners (`squircle-8`). The 404 card uses `card-surface`. They replaced the old dashed hairlines, which are retired; [`docs/dashed-borders.md`](docs/dashed-borders.md) records how those worked.
- **Page-link dot micro-interaction** — in the sidebar, a small black dot carries the "active" black from the old page link to the new one: it drains the old link, arcs left, knocks and inks the new link, then fades. It plays on click, keyboard and back/forward, and a hover mid-trip is honoured when the trip ends. Built with the Web Animations API (transform / opacity / clip-path only, no library); every number lives in `src/components/motion/pageNavSwitch/settings.ts`. The dot's steps are chained, each starting the moment the one before ends, because Safari (since the macOS 27.3 update) hides every animation on an element while one stacked on top is still waiting out its delay. Step-by-step walkthrough with screen recordings in [`docs/motion/pageNavSwitch.md`](docs/motion/pageNavSwitch.md).
- **Spring easing** — the sidebar links' hover, the pills and the résumé overlay move with a spring easing sampled from Figma (`--ease-spring-gentle` in `globals.css`). It was made for the case-study card hover, which the 2026 refresh removed; [`docs/case-study-card-hover.md`](docs/case-study-card-hover.md) still explains how the spring works.
- **Particle sand reveal** *(experimental)* — the résumé sheet dissolves into sand below a line near the bottom of the screen and settles back into place as it scrolls up. It's an opt-in `particleReveal` switch on the shared `Overlay`. It started on the case study but was turned off there because it slowed down skimming a long study; the résumé is short enough that it clears after a little scrolling. The card is snapshotted to an image (`modern-screenshot`) and animated with WebGL2, so it doesn't depend on Chrome's experimental HTML-in-Canvas API. It's a decorative layer on top: the real card stays underneath for clicks, text selection and screen readers, and it switches off under reduced motion or without WebGL2.
- **Theme-aware favicons** — the browser tab icon switches with the OS/browser colour scheme.
- **Sharp images, one file each** — case-study thumbnails and card images are exported from Figma at 4× the size they're shown at and converted to lossless WebP (pixel-identical to the PNG), one file per image with no 1×/2×/3× sets, served as a plain `<img>`. 2× exports looked soft on a 1× external monitor and at in-between widths. Why they're image files rather than inline SVG, including the Vercel request-quota incident that move solved, in [`docs/vercel-isr-quota.md`](docs/vercel-isr-quota.md).
- **Social-share ready** — Open Graph/Twitter metadata, a designed static share card for the home page, and generated per-study share cards.
- **Machine-readable for AI** — schema.org JSON-LD (Person, WebSite, a CreativeWork per study, an AboutPage for `/about`) and a `/llms.txt` brief that includes the About text make the site legible to AI tools, not just search engines. Full write-up in [`docs/machine-readable-portfolio.md`](docs/machine-readable-portfolio.md).
- **Accessibility hardened** — real focus trap on the résumé dialog, correct heading outline (the home page keeps a "Selected work" heading for screen readers only), keyboard-scrollable card rows named after their section, keyboard-safe backdrop close, clean back-button history, branded 404.
- **Same behavior in every browser** — links and enabled buttons always show the hand cursor, and images and videos can't be dragged out of the page (CSS for Chrome, Edge and Safari; `draggable={false}` for Firefox).
- **Fully responsive, three tiers** — see [Responsive design](#responsive-design) below.
- **Version in the footer** — the footer shows the site version and when it was last updated ("v2.0 • 29th Dec, 2026"), from `siteVersion` and `lastUpdated` in `src/lib/content.ts`. Agents update both on every push to origin: the version from the branch name, the date as the day of the push (see `AGENTS.md`).
- **Analytics run production-only** — Clarity and PostHog no-op under `pnpm dev`, so local testing never pollutes real visitor data.

## Responsive design

Built and verified as three separate phases against Figma references at each width — the design changes mechanism, not just size, at each tier.

| Width | What changes |
|---|---|
| **≥900px** | True desktop: fixed sidebar alongside a centered content column |
| **600–900px** | Sidebar becomes the bottom pill (identity + current page + native dropdown, max 520px wide), or a Back pill on a case study; the 600px column centers in the window, and the résumé overlay goes full-bleed |
| **<600px** | Same pill at screen width minus 72px (tightening below 368px so it never overflows); the column fills the screen less 16px a side, the stats stack, and case-study point cards narrow so the next one peeks in |

## Status

**Live at [arshkaushik.com](https://arshkaushik.com)** — deployed on Vercel (DNS via Cloudflare), fully responsive across all three breakpoint tiers, with Clarity + PostHog analytics running in production.

On `main`: the on-site résumé at `/resume` (desktop + mobile) on a shared `Overlay`, the sidebar page switcher, the About page (desktop + mobile) and its machine-readable layer, the redesigned bottom nav pill, Vercel Speed Insights, a Twitter / X nav link (also in the schema.org `sameAs` profiles), the sand reveal on the résumé, the Experiments page (`/experiments`) with its first 12 experiments (the sidebar's first link renamed to "Index", and the centring gutter moved from the root layout into `PageColumn` so a page can opt out of it), and an unlisted page at `app/bland/` (kept out of the sitemap, `llms.txt` and search results; the Sidebar hides itself there; card visuals load 1x/2x by screen density and open a sharper 3x view on click; the Generative work video ships as MP4 with a WebM fallback and recovers if a phone refuses to replay it).

**On `v2.0-structuralRefinement`** (not on `main` or the live site yet):

- The sidebar page-link dot micro-interaction, a new `src/components/motion/` home for JavaScript-driven motion (engine + tunable settings per interaction), and `learn/` renamed to `docs/` with a `docs/motion/` section. The dot's steps are now chained so it stays visible in Safari.
- The 2026 refresh of Home, About and Experiments from the new Figma design: a narrower 200px sidebar, no dashed rails or white boxes, a new intro line and stats on Home, `card-surface` cards with smoothed corners, and a footer that sits at the bottom of short pages.
- Case studies as full pages instead of the modal, with card images for all three studies (design system, connector configuration and command line).
- The sidebar fade: case-study cards slide under a fading, blurred sidebar instead of being cut at its edge, with the sidebar's width as one `--sidebar-w` token.
- More project-level AI skills in `.agents/skills/` (the Impeccable skill was tried and removed).
- No more dashed borders: the pills and skip link have the cards' edge with smoothed corners (`hairline-edge`), the 404 card uses `card-surface`, and the dashed utilities are removed. Case study body text comes from one `case-study-body` utility, and the case study details stack label-above-value on phones.
- Chevron scroll buttons on the case study card rows and on /bland's card rows (copied into `app/bland/`, which stays self-contained; there they sit on each section's subtitle line), add-on assets between case study sections (the design system study opens with its documentation site and Storybook as two image sequences), and the company context paragraph at 12/16.
- Share images in the 2026 design: the home og:image without rails or box, and the three case study og:images in the same left-aligned layout (name, serif title, subtitle).
- 4× lossless WebP thumbnails and design system card images, the hand cursor on links and buttons in every browser, and images that can't be dragged out of the page.
- Two version management videos on the command line case study (after the hero and after The Real Problem; the design evolution cut is now 27s), each pausing 2s between loops, with fixes so they keep looping in Safari after switching apps or going Back.
- A soft click sound on the sidebar page links (desktop).
- The site version and last-updated date in the footer, kept current on every push.
- `TODO.md`: one list of everything deferred or still open, which agents add to and tick off.
- Agent instructions shared with Codex through `AGENTS.md` (with `CLAUDE.md` importing it), a project `.codex/config.toml` for Playwright, and the ui-redline-walkthrough skill for Claude and Codex.

**Testing on a phone:** run `pnpm dev`, put the phone on the same Wi-Fi and open `http://Arsh-Nimbus-3.local:<port>` (the Mac's Bonjour name) or the "Network" IP address `pnpm dev` prints. Both are allowed via `allowedDevOrigins` in `next.config.ts`; without that, pages load but in-app navigation silently does nothing.

## Docs

The [`docs/`](docs/) folder documents the trickier pieces line-by-line — the reasoning behind the code and, where relevant, the debugging story:

- [`docs/dashed-borders.md`](docs/dashed-borders.md) — *(superseded)* the dashed-hairline system and the bugs behind it; the top note lists what replaced each dashed edge.
- [`docs/case-study-card-hover.md`](docs/case-study-card-hover.md) — *(superseded)* the spring-based hover reveal on the old case-study cards; the spring itself is still in use.
- [`docs/case-study-modal.md`](docs/case-study-modal.md) — *(superseded)* the URL-addressable case-study overlay. Case studies are full pages now; the résumé still uses its `Overlay`.
- [`docs/focus-visible-outline.md`](docs/focus-visible-outline.md) — a focus-ring bug and its fix.
- [`docs/machine-readable-portfolio.md`](docs/machine-readable-portfolio.md) — making the site legible to AI tools (Part 3 covers the About page).
- [`docs/vercel-isr-quota.md`](docs/vercel-isr-quota.md) — how a low-traffic portfolio burned 75% of a request quota, and the fix.
- [`docs/svg-thumbnail-blur.md`](docs/svg-thumbnail-blur.md) — *(superseded)* the thumbnail-blur investigation that preceded the current approach.
- [`docs/inline-svg-thumbnails-explained.md`](docs/inline-svg-thumbnails-explained.md) — *(superseded)* a walkthrough of the earlier inline-SVG thumbnail implementation.
- [`docs/case-study-refresh-behavior.md`](docs/case-study-refresh-behavior.md) — *(superseded)* the case-study refresh/back-button bug and its fix, from the modal days; the résumé's standalone page still follows its design.
- [`docs/motion/pageNavSwitch.md`](docs/motion/pageNavSwitch.md) — the sidebar page-link dot, step by step: timing, when it plays, how it's built, how to tune it (with screen recordings).
