@AGENTS.md

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- Before editing code, trace impact first: use `graphify path "<target>" "<dependent>"` (or `graphify query`) to find callers and dependents, so you know what the change affects.
- Don't open with grep/glob for navigation — reach for them only after query/path/explain come up short.

## Git

- Whenever the user asks to push to origin (e.g. "push origin", "push to origin", "commit and push"), FIRST update `README.md` to reflect what's being pushed (project structure, notable features, docs, status), THEN run `graphify update .` so the local knowledge graph matches the code being pushed — then commit and push. Never push without bringing the README up to date in the same push.

## Image assets

- Every raster image Arsh adds (thumbnails, card images, screenshots, frames) is exported from Figma at **4x the size it is displayed at** — the largest CSS size it's shown at on the site. E.g. the home case-study thumbnails are shown at 820×473, so the files are 3280×1892.
- One 4x file per image, used everywhere; no 1x/2x/3x `srcset` sets. 2x exports looked soft on a 1x external monitor and at in-between widths; 4x (what production used) stays crisp on every screen and when zoomed.
- Arsh drops PNGs in; convert each to **lossless WebP** (PIL: `lossless=True, quality=100, method=6, exact=True`), check it is pixel-identical to the PNG, then delete the PNG.
- If a delivered asset is under 4x for its display size, flag it to Arsh before using it — don't upscale it.
- Doesn't apply to SVGs or video.

## Reuse over repetition

- **Count where a value is written, not how often it renders.** A value written once inside a component stays in that component, even if the component appears many times on a page (e.g. `CaseStudyCard`'s sizes are written once, so they stay there, not in `globals.css`). It moves to something shared only when a second, separate place in the code needs it.
- When something is written in a second place, make it reusable:
  - a colour, size or other value → a token in `@theme` (`globals.css`)
  - a group of styles that always go together → an `@utility` in `globals.css` (e.g. `card-surface`)
  - a piece of markup with its own job → a component in `src/components/`
- Before writing something new, check for an existing token, utility or component and use it instead of hard-coding a copy.
- If you spot repetition that's already in the code, tell Arsh rather than silently refactoring it; he reviews and edits the code himself.
- Keep reusable pieces simple and clearly named. No abstractions for things that are only written once.
- Never `@apply` one custom utility inside another `@utility`: Next's CSS build silently drops the whole rule (no error). Write the properties out, or share values through custom properties on `:root` (as `squircle-*` and `card-surface` do).
