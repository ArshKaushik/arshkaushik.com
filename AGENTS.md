# Agent instructions

These instructions are for any AI coding agent working in this repo (Claude Code reads them through `CLAUDE.md`, Codex reads this file directly).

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
- **Footer version and date, on every push to origin**, before the README step: update `siteVersion` and `lastUpdated` in `src/lib/content.ts` (shown in the footer as "v2.0 • 29th Dec, 2026").
  - `siteVersion`: the version at the start of the current branch name, e.g. `v2.0` from `v2.0-structuralRefinement`. If the branch name has no version, ask Arsh instead of guessing.
  - `lastUpdated`: today's date, the day of the push, as `YYYY-MM-DD` (the footer formats it).
  - Commit this with the README update, then push. If both already match (a second push the same day on the same version), there's nothing to change.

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

## Working with Arsh

- **Arsh is a product designer relearning TypeScript, React and Next.js through this project.** When he asks a question, answer it; don't edit files. Before any change, give a plan and say which files you'll create or edit and where. Briefly explain non-obvious TS/React/Next idioms in the code you write.
- **Explain, then decide.** Before asking him to choose, explain each option in plain words: what the issue is, its real impact, and the tradeoffs.
- **He designs the visible UI and copy.** Don't add new visible design or copy on your own; point out the gap and let him design it. Invisible, mechanical fixes (accessibility, performance, small bugs) are fine.
- **He edits comments and names himself.** Report stale or misleading comments instead of rewriting them, unless he asks.
- **Visual quality comes first.** Any change that could visibly affect assets (image pipelines, compression, resizing, font rendering) needs his visual check before it's called done.
- **Commit only when asked.**
- **`TODO.md` is the one list of deferred work.** When Arsh puts something off ("later", "remember this", "not now"), or you offer something he doesn't decide on, add a row to the right table there: the next unused number, ⬜ or ⏸️, a short title, one line of context, today's date in Created, written like the footer ("29th Dec, 2026"). When an item gets done, set ✅ and fill in Done. Never renumber or delete rows; dropped ideas become 🚫 with the reason. Mention the change in your reply.
- **AI-tool folders** (`.agents/`, `.claude/skills/`, `.cursor/` and the like) are committed as a public showcase of the tools used. Never gitignore them.

## Dev environment

- **Dev server: port 3000 only.** Never start or stop it, and never start a second server on another port to check something; ask Arsh. `pnpm build` on its own (no server) is fine for build checks.
- **`globals.css` changes not showing:** first check the served CSS chunk for the rule (an `@apply` of a custom utility inside `@utility` is silently dropped, see above). If the rule is correct but stale, Arsh stops the server, `rm -rf .next/dev/cache` (only that folder), and he restarts it. A plain restart keeps the stale cache.
- **`Cannot find module ... restore-node-options.cjs` on every node or pnpm command:** the terminal has inherited a stale `NODE_OPTIONS`. Run commands as `env -u NODE_OPTIONS pnpm ...`.

## /bland is isolated

- `src/app/bland/` is an unlisted pitch page and stays self-contained. Never import from it, and don't change anything inside it unless Arsh asks.
- If something there is useful elsewhere, copy it into the right shared place (e.g. `src/components/`). That duplicate is expected; it's an exception to "Reuse over repetition".
