# Page Nav Switch — How Long the Dot Trip Takes

The sidebar's page links (Index / Experiments / About) hand the "active" black
from the old link to the new one with a small dot: it wakes, drains the old
link, arcs left, knocks and inks the new link, then fades.

**Files involved:**
| File | Role |
|------|------|
| `src/components/layout/navDotMotion.ts` | Every tunable number (durations, distances, easing) |
| `src/components/layout/PageNav.tsx` | The links, the dot, and the animation sequence |

---

## Timeline of one trip

Measured from the click, with the dot already awake from a hover. The names
are the durations in `navDotMotion.ts`; bracketed numbers are today's values.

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
- **Slow motion:** set `slowMotion` in `navDotMotion.ts` to 5 and every number
  here is ×5. Set it back to 1 when done.
