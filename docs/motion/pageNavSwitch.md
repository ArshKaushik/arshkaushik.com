# Page Nav Switch — The Dot That Carries the Black, Explained Step by Step

A walk-through of the sidebar's page-link micro-interaction: what you see at
every step, which setting controls it, when it plays (and when it doesn't), and
how it's built. Read top to bottom; it builds up.

**The effect:** the sidebar's page links (Index / Experiments / About) show the
current page in black at 14px; the others are grey at 12px. When the page
changes, the black doesn't just jump. A small black dot **pulls the black out
of the old link**, travels in a **leftward arc**, and **hits the new link**,
handing the black over. Then it fades away. Figma: section
`page-route-click-interaction`.

**See it:**

<video src="../assets/pageNavSwitch/navLink-interaction.mp4" controls muted loop playsinline width="702"></video>

[Normal speed (MP4)](../assets/pageNavSwitch/navLink-interaction.mp4)

<video src="../assets/pageNavSwitch/navLink-interaction-slow.mp4" controls muted loop playsinline width="702"></video>

[Slowed down (MP4)](../assets/pageNavSwitch/navLink-interaction-slow.mp4): easier to see each step below.

> The players show in VS Code / Cursor preview and most Markdown viewers.
> GitHub doesn't play videos stored in the repo inline. There, click the links
> instead.

**Files involved:**
| File | Role |
|------|------|
| `src/components/motion/pageNavSwitch/settings.ts` | Every tunable number (durations, distances, sizes, easing). The only file you edit to tune it |
| `src/components/motion/pageNavSwitch/DotEngine.ts` | The animation code: measures the links, builds the arc, plays each step |
| `src/components/layout/PageNav.tsx` | The links + dot markup; creates the engine and tells it when the page changes |
| `src/components/layout/Sidebar.tsx` | Renders `<PageNav current={…} />` and works out which page is current |

Names in `code` below (like `tugDistance`) are the settings in `settings.ts`.
Numbers in [brackets] are today's values.

---

## 1. The cast

Every link is built in layers, so each kind of motion has its own element and
nothing fights:

```
<Link data-page-link="/experiments">          the link (row is 28px tall, never moves)
  <span data-shift>                           takes the tug / knock  (translateX)
    <span data-scale>                         takes the 12px ↔ 14px  (scale)
      <span grey>Experiments</span>           the grey label, always there
      <span data-ink black>Experiments</span> a black copy on top, cut with clip-path
```

- **The black is a second copy of the label**, laid exactly over the grey one.
  It's cut with `clip-path: inset(...)`. Uncovering it left → right is the
  **ink**. Covering it again right → left is the **drain**. That's how black can
  "flow" into or out of a word with a hard edge, which a colour fade can't do.
- **The 14px active size is a scale**, not a real font size: the 12px label
  scaled ×1.1667 from its left edge. The hover already used the same trick, so
  hover → active never jumps.
- **The dot** is one 4px black circle inside the nav, always in the page but
  invisible at rest. "Hidden" means 2px (`dotSizeHidden`) and opacity 0;
  "awake" means 4px (`dotSizeAwake`) and fully visible.

**Where the dot sits** (horizontal distances from the link text's left edge):
- **Resting spot:** centre `restOffset` [8px] left of the text, vertically
  centred on the row. It wakes, waits and fades here.
- **Landing spot:** centre `landingOffset` [2px] left of the text, so its edge
  just touches the first letter. This is the moment of the hit.

---

## 2. Step by step (Index → Experiments)

### Step 0: at rest

Index is black at 14px. Experiments and About are grey at 12px. The dot is
hidden (2px, invisible) at Index's resting spot.

### Step 1: hover (only with a mouse)

You move the mouse onto **Experiments**:

- **The link grows** 12px → 14px with the site's gentle spring (520ms), and
  **stays grey**. The black only ever arrives with the dot.
- **After `hoverDelay` [60ms]**, the **dot wakes at Index** (where the black
  is now): it grows 2px → 4px and fades in, over `wakeDuration` [240ms] on the
  soft `easeWake` curve. The short delay means sweeping the mouse across the nav
  doesn't make the dot flicker.
- **Moving to About** instead: the dot stays awake at Index.
- **Hovering the active link (Index)**: nothing happens, and an awake dot
  goes back to sleep.
- **Leaving the nav without clicking**: the dot shrinks back to 2px and fades
  out over `fadeDuration` [160ms]. Leaving can interrupt a wake halfway, and
  the fade carries on from wherever the dot is, so it never jumps.

### Step 2: departure (you click)

- **The dot detaches**, and Index feels it:
  - **Tug:** Index is pulled `tugDistance` [4px] left and springs back.
  - **Shrink:** Index goes 14px → 12px.
  - **Drain:** Index's black empties **right → left**, towards the dot, as if
    the dot sucks it out.
- All three take `drainDuration` [180ms] and start the moment the dot leaves.
- If the dot wasn't awake yet (keyboard, back/forward), it first wakes at Index
  (`wakeDuration` [240ms]) and the departure follows straight after.

### Step 3: travel (the arc)

- The dot travels from Index's resting spot to Experiments' landing spot
  in `travelDuration` [260ms], on `easeTravel`, a strong ease-in-out.
- The path always **swings left**, `arcBulge` [11px] at its widest, whether
  the next link is below or above.
- **The bulge is the same width for every trip**; only its height changes. Index → About is a taller
  arc than Index → Experiments, never a wider one.
  (The math: x slides from start to end while subtracting `arcBulge × sin(π·t)`,
  a half sine. y moves straight from row to row.)

### Step 4: the hit

At the landing spot the dot touches the "E", and three things start together:
- **Knock:** Experiments is knocked `hitDistance` [4px] right, over
  `hitDuration` [110ms].
- **Ink:** black fills Experiments **left → right**, over `inkDuration`
  [210ms]. The dot "gives" it the black.
- **Bounce:** the dot bounces back from the landing spot to Experiments'
  resting spot, in the same `hitDuration` [110ms].
- **Grow:** if you clicked, Experiments is already 14px from the hover. After
  keyboard or back/forward it grows to 14px here, at the hit.

### Step 5: settle and goodbye

- **Settle:** Experiments slides back the 4px, over `settleDuration` [210ms],
  with the site's gentle spring (`easeImpact`).
- **Goodbye:** the moment it's back in place, the dot's job is done. It
  shrinks to 2px and fades out over `fadeDuration` [160ms].
- Everything is now back at Step 0, with Experiments as the active link.
- **Unless you're hovering another page link** (say you moved back to Index
  while the dot was travelling). That counts as a hover, so the dot **doesn't
  fade**: it stays awake beside Experiments, ready for the next click, exactly
  as if you'd just hovered Index (Step 1). It fades once you leave the nav or
  hover Experiments itself.

---

## 3. How long it takes

Measured from the click, with the dot already awake from a hover.

| Phase | Starts at | Length |
|---|---|---|
| Travel (the old link drains black at the same time, `drain` [180]) | 0 | `travel` [260] |
| Hit + ink fill (`ink` [210] overlaps the settle) | `travel` [260] | `hit` [110] |
| New link settles back | `travel + hit` [370] | `settle` [210] → settled at **[580]** |
| Dot fades | `travel + hit + settle` [580] | `fade` [160] → done at **[740]** |

**Total:** `travel + hit + settle + fade` = **740ms** today.

- **Keyboard / back-forward:** there's no hover first, so the dot's `wake` [240]
  plays before travel. Everything shifts by 240 → done at **980ms**.
- **Hover itself** (before any click): `hoverDelay + wake` = 60 + 240. Not
  counted above, since it happens while you're still hovering.
- **What the eye reads as "done":** the new link looks fully settled at 580ms;
  the last 160ms is only the dot fading out.
- **Drain and ink don't change the total**: each is shorter than the phases
  it sits inside. They'd only stretch it if `ink` grew past `hit + settle`, or
  `drain` past `travel + hit + settle`.

---

## 4. When it plays, and when it doesn't

**It plays whenever the active page changes:**
- clicking a page link
- pressing Enter on a focused link (keyboard)
- the browser's back / forward buttons
- clicking the name at the top of the sidebar (goes to Index)

The trigger is "the page changed", not "a link was clicked". That's why all four
work the same way.

**It doesn't play:**
- **On first page load.** The engine remembers where it is and stays still.
- **Clicking the link you're already on**, or Index while on a case study
  (`/work/*` already counts as Index). The page doesn't change.
- **⌘ / Ctrl / Shift / middle-click.** The page opens in a new tab, so this
  one doesn't change.
- **Opening the résumé.** The active link stays the same.
- **For the bottom links** (Resume / LinkedIn / Email), BackNav and the mobile
  pill. They aren't part of it.
- **On mobile.** The sidebar only exists at 900px and up.

**Special cases:**
- **Keyboard focus** (Tab onto a link) doesn't wake the dot. Only an actual
  page change does.
- **Touch screens at 900px+** (tablets): a tap fires a fake hover first, so the
  dot only listens to a real mouse. A tap goes straight to the trip, and the
  hover grow is also switched off for touch.
- **A second click mid-trip:** the current trip finishes faster
  (`queuedTripSpeed` [0.5] = twice as fast), then the next trip starts from
  where the dot is, with no fade in between. If you click several times, only
  the latest click counts, so you get at most one extra trip. A link you
  clicked while waiting stays grey until its own trip inks it.
- **Hovering during a trip** doesn't change the trip: it owns the dot until
  the new link settles. But the hover isn't forgotten. When the trip ends, the
  engine checks which link the mouse is resting on:
  - **another page link** → the dot stays awake beside the new page (no fade).
    Without this check, the dot would fade and only come back after you moved
    the mouse off the link and on again, because the browser announces a
    hover only once, when the pointer enters.
  - **the new page's link, or outside the nav** → the dot fades as normal.
- **Hovering during the fade** (the 160ms after the settle): hovering another
  page link takes the dot back. It wakes again from wherever the fade had got
  to, so nothing jumps. Hovering the new page's link lets it finish fading.
- **Leaving the site's layout mid-trip** (e.g. going to `/bland`, which has no
  sidebar): every animation and timer is cancelled cleanly. Coming back counts
  as a first load.
- **Reduced motion** (the OS setting): deliberately ignored. The full
  interaction plays for everyone.

---

## 5. How it's built

**React draws the end, the engine animates the journey.**
`PageNav.tsx` always renders the links in their *final* state: the new link is
already black and 14px in the HTML. `DotEngine.ts` then uses the browser's Web
Animations API (`element.animate()`) to show the *old* look first and animate
towards the new one. When the trip ends, the engine cancels its animations,
and the plain classes underneath already match, so nothing jumps. It runs in a
`useLayoutEffect`, before the browser paints, so the new state never flashes
before the animation starts.

**Why `element.animate()` and not a library or a JS loop:**
- It's built into the browser, so there's no dependency.
- It animates only `transform`, `opacity` and `clip-path`, which run off the
  main thread. The motion stays smooth while Next.js is loading the new page
  at the same moment.
- The text steps are scheduled up front with a `delay`, so the whole sequence
  plays as one timeline. Nothing waits on timers that could drift.
- The dot's steps are the exception: each one starts when the one before it
  ends, timed to that exact moment so it keeps the same timeline. **Safari
  rule:** never put an animation that's still waiting out its `delay` on top
  of another animation of the same element. Chrome shows the one underneath,
  as the spec says. Safari (from the macOS 27.3 update, Dec 2026) hides the
  whole stack instead, which made the dot vanish during the arc. The same rule
  is why the new link's knock and settle are one animation with two segments.

**The hand-off between the two files** is the `data-*` attributes in the
markup: `data-page-link`, `data-shift`, `data-scale`, `data-ink`. The engine
finds what to animate through them. While the engine animates a link's size, it
sets `data-dot-busy` on it, which switches that link's CSS hover transition off
so the two don't fight. **If you rename one of these attributes in
`PageNav.tsx`, the motion breaks.** `DotEngine.ts` lists them at the top.

**Easing, one curve per kind of motion** (all in `settings.ts`):
| Setting | Used for | Why |
|---|---|---|
| `easeWake` | dot appearing on hover | soft ease-out: noticeable, not a pop |
| `easeAppear` | dot fading, the knock, the bounce back, the tug out | strong ease-out: responds instantly |
| `easeTravel` | the arc | strong ease-in-out: things moving across the screen speed up, then slow down |
| `easeImpact` | the tug back, the settle | the site's gentle spring, matching the hover |
| `easeInk` | drain and ink | plain `ease`, for colour |

---

## 6. Tuning it

All in `settings.ts`. Save, and the dev server reloads it.

| If you want… | Change |
|---|---|
| a stronger / weaker tug on the old link | `tugDistance` |
| a stronger / weaker knock on the new link | `hitDistance` |
| a wider / narrower arc | `arcBulge` |
| the dot further from / closer to the text | `restOffset`, `landingOffset` |
| a bigger dot | `dotSizeAwake` (and `dotSizeHidden` for its hidden size) |
| the whole thing faster / slower | the durations: `travelDuration`, `hitDuration`, `settleDuration`, … |
| the dot to appear sooner on hover | `hoverDelay`, `wakeDuration` |
| a different feel for one step | its easing (table above) |
| to study it frame by frame | `slowMotion`: 5 = everything 5× slower. **Set it back to 1 before committing** |

---

## 7. Where it bends Emil Kowalski's animation rules (on purpose)

The design follows the Emil Kowalski skills in `.claude/skills/`. It only
animates `transform` / `opacity` / `clip-path`, it never starts from
`scale(0)`, it uses ease-out to appear and ease-in-out to travel, it never uses
ease-in, it waits before showing on hover, and hover only responds to a real
mouse. Four rules are broken deliberately:

1. **It plays on keyboard navigation.** Emil says never animate keyboard
   actions, but that rule is about things done 100+ times a day. Switching
   pages is rare.
2. **Reduced motion is ignored.** Arsh's decision: the interaction is the
   point.
3. **The whole sequence runs longer than 300ms** (740ms). Each step stays
   under 300ms; they're chained into one story.
4. **A second click queues the next trip** instead of re-aiming the dot
   mid-flight. The current trip speeds up instead.
