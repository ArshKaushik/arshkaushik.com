// Every tunable number for the sidebar's page-link dot (DotEngine.ts, used by PageNav.tsx).
// Change a value, save, and the dev server reloads it. Nothing else to edit.
//
// The story the numbers tell (Index → Experiments):
//   hover Experiments → dot wakes at Index → dot detaches (Index tugged left,
//   drained of black) → dot travels in a leftward arc → dot hits Experiments
//   (knocked right, inked black) → Experiments settles back → dot fades out.

export const navDotMotion = {
    // ── Distances (px) ──────────────────────────────────────────────────
    tugDistance: 4, // how far the OLD link is pulled left as the dot detaches
    hitDistance: 4, // how far the NEW link is knocked right when the dot hits
    arcBulge: 11, // how far left the dot's arc swings out (same for every trip; only its height changes)
    restOffset: 8, // where the dot rests: its centre this far left of the link text
    landingOffset: 2, // where the dot lands: its centre this far left of the text (2 = edge touching the letter)

    // ── Dot size (px) ───────────────────────────────────────────────────
    dotSizeHidden: 2, // size while hidden (it's also invisible then)
    dotSizeAwake: 4, // size while awake, travelling and hitting

    // ── Timing (ms) ─────────────────────────────────────────────────────
    // How these chain into one trip (with a timing table): docs/motion/pageNavSwitch.md
    hoverDelay: 60, // wait this long on a hovered link before the dot wakes (stops flicker when sweeping the nav)
    wakeDuration: 240, // dot growing + appearing
    drainDuration: 180, // black draining out of the old link, plus its tug left and back
    travelDuration: 260, // the arc trip
    hitDuration: 110, // the new link getting knocked right (the dot bounces back in the same time)
    inkDuration: 210, // black filling the new link, left to right (starts at the hit)
    settleDuration: 210, // the new link sliding back; when it lands, the dot starts fading
    fadeDuration: 160, // dot shrinking + fading back to hidden

    // ── A second click mid-trip ─────────────────────────────────────────
    queuedTripSpeed: 0.5, // the current trip finishes at this fraction of its time (0.5 = twice as fast), then the next trip plays

    // ── Easing (one per phase) ──────────────────────────────────────────
    // Any CSS easing works: "ease", "ease-out", "cubic-bezier(…)", "linear(…)",
    // or a site variable written as "var(--ease-…)".
    // Alternatives to try: "cubic-bezier(0.32, 0.72, 0, 1)" (iOS drawer), "ease-out".
    easeWake: "cubic-bezier(0.33, 1, 0.68, 1)", // dot waking (gentle ease-out, so the appearance reads instead of popping)
    easeAppear: "cubic-bezier(0.23, 1, 0.32, 1)", // dot fading, knock, bounce back (strong ease-out)
    easeTravel: "cubic-bezier(0.77, 0, 0.175, 1)", // the arc trip (strong ease-in-out)
    easeImpact: "var(--ease-spring-gentle)", // tug back, settle (the site's springy curve, from globals.css)
    easeInk: "ease", // black draining + filling

    // ── Debug ───────────────────────────────────────────────────────────
    slowMotion: 1, // multiplies every duration: 5 = whole interaction 5× slower, for judging timing. Keep 1 when done.
} as const;
