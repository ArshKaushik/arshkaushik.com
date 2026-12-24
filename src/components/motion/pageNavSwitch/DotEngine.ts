// The engine behind the sidebar's page-link dot (used by
// src/components/layout/PageNav.tsx). Every tunable number lives in
// settings.ts next to this file; the timing is explained in
// docs/motion/pageNavSwitch.md.
//
// It works on the links' DOM directly with the browser's Web Animations API
// (element.animate). React renders the links in their FINAL state; the
// engine layers the motion on top and cancels it at the end, when the
// classes underneath already match. It finds the parts it animates through
// data attributes PageNav puts in its markup:
//   [data-page-link="<href>"]  each link
//   [data-shift]               span that takes the tug/knock (translateX)
//   [data-scale]               span that takes the 12↔14 size (scale)
//   [data-ink]                 the black copy of the label, cut with clip-path
//   data-dot-busy              set BY the engine on a link while it animates
//                              its scale, to switch the CSS transition off

import { navDotMotion as M } from "./settings";

// 14px ÷ 12px: the active link is the 12px label scaled up, the same trick the
// hover already used (see NavLink.tsx), so hover → active never jumps.
const ACTIVE_SCALE = "1.1667";

const noop = () => {};
const ms = (n: number) => n * M.slowMotion;
const HIDDEN_SCALE = M.dotSizeHidden / M.dotSizeAwake;
const CLIP_SHOWN = "inset(0 0 0 0)";
const CLIP_HIDDEN = "inset(0 100% 0 0)"; // eaten from the right

// animate() can't read CSS variables, so "var(--ease-…)" is looked up on the
// page (the root element carries the site's theme variables).
function ease(value: string): string {
    const m = value.match(/^var\((--[\w-]+)\)$/);
    if (!m) return value;
    const resolved = getComputedStyle(document.documentElement)
        .getPropertyValue(m[1])
        .replace(/\s+/g, " ")
        .trim();
    return resolved || "ease-out";
}

// Waits for animations to end. A cancelled animation rejects its promise;
// that's expected (we cancel on purpose), so it's swallowed, not logged.
function allFinished(anims: Animation[]): Promise<boolean> {
    return Promise.all(anims.map((a) => a.finished)).then(
        () => true,
        () => false,
    );
}

type LinkParts = {
    link: HTMLElement;
    shift: HTMLElement;
    scale: HTMLElement;
    ink: HTMLElement;
};

export class DotEngine {
    private shown: string | null = null; // the link the visuals show as active (or the current trip's destination)
    private latest: string | null = null; // the newest active link React gave us
    private phase: "idle" | "trip" | "fade" = "idle";
    private dotAwake = false;
    private textAnims: Animation[] = [];
    private dotAnims: Animation[] = [];
    private busy: HTMLElement[] = [];
    private pending: string | null = null; // a page change that arrived mid-trip
    private sped = false;
    private hoverTimer: number | undefined;
    private mouseInNav = false; // a real mouse is over the nav (set on hover, cleared on leave)
    private runId = 0; // bumps on every trip/fade, so stale callbacks can tell they're stale
    private destroyed = false;

    constructor(
        private nav: HTMLElement,
        private dot: HTMLElement,
    ) {}

    // ── Called from React ──────────────────────────────────────────────

    goTo(href: string) {
        this.latest = href;

        // First call (mount): just remember where we are. No animation on
        // page load.
        if (this.shown === null) {
            this.shown = href;
            this.park(href);
            return;
        }

        if (this.phase === "trip") {
            // Mid-trip: let this trip finish (faster), then go on to the
            // newest page. Only the latest wins if several clicks pile up.
            this.pending = href === this.shown ? null : href;
            // React has just made the waiting link active (black). Keep it
            // grey until its own trip inks it; that trip cancels this hold.
            const waiting = this.pending && this.parts(this.pending);
            if (waiting) {
                this.textAnims.push(
                    waiting.ink.animate(
                        [{ clipPath: CLIP_HIDDEN }, { clipPath: CLIP_HIDDEN }],
                        { duration: 0, fill: "forwards" },
                    ),
                );
            }
            if (this.pending && !this.sped) {
                this.sped = true;
                for (const a of [...this.textAnims, ...this.dotAnims]) {
                    a.updatePlaybackRate(1 / M.queuedTripSpeed);
                }
            }
            return;
        }

        if (href === this.shown) return;
        window.clearTimeout(this.hoverTimer);
        this.startTrip(this.shown, href);
    }

    hoverLink(href: string, pointerType: string) {
        // Mouse only: a tap on a touch screen fires a fake hover first.
        if (pointerType !== "mouse") return;
        this.mouseInNav = true;
        // Mid-trip the trip owns the dot. The hover isn't lost though:
        // endTrip checks which link the mouse is resting on.
        if (this.phase === "trip") return;
        if (this.phase === "fade") {
            // The dot is on its way out after a trip. Hovering the active
            // link lets it go; hovering another one takes it back.
            if (href === this.latest) return;
            this.stopFade();
        }
        window.clearTimeout(this.hoverTimer);
        if (href === this.latest) {
            this.sleep(); // hovering the current page does nothing
            return;
        }
        if (this.dotAwake) return;
        this.hoverTimer = window.setTimeout(
            () => this.wake(),
            ms(M.hoverDelay),
        );
    }

    leaveNav() {
        this.mouseInNav = false;
        window.clearTimeout(this.hoverTimer);
        this.sleep();
    }

    destroy() {
        this.destroyed = true;
        window.clearTimeout(this.hoverTimer);
        this.cancel(this.textAnims);
        this.cancel(this.dotAnims);
        this.setBusy([]);
    }

    // ── Hover: wake / sleep the dot at the current page ────────────────

    private wake() {
        if (this.phase !== "idle" || this.dotAwake || !this.latest) return;
        this.dotAwake = true;
        const r = this.rest(this.latest);
        // One keyframe = "animate from wherever the dot is now to here",
        // so a wake that interrupts a fade continues smoothly.
        this.animateDot([{ transform: this.at(r.x, r.y, 1), opacity: 1 }], {
            duration: ms(M.wakeDuration),
            easing: ease(M.easeWake),
        });
    }

    private sleep() {
        if (this.phase !== "idle" || !this.dotAwake || !this.latest) return;
        this.dotAwake = false;
        const r = this.rest(this.latest);
        const fade = this.animateDot(
            [{ transform: this.at(r.x, r.y, HIDDEN_SCALE), opacity: 0 }],
            { duration: ms(M.fadeDuration), easing: ease(M.easeAppear) },
        );
        const id = this.runId;
        allFinished([fade]).then((ok) => {
            // Re-woken meanwhile, or a trip started: leave it alone.
            if (!ok || this.dotAwake || id !== this.runId) return;
            this.cancel(this.dotAnims); // resting state = the parked base
        });
    }

    // ── The trip ───────────────────────────────────────────────────────

    // Safari: never leave an animation waiting out a `delay` on top of
    // another animation of the SAME element. By the spec a waiting animation
    // has no effect, so the one underneath shows (Chrome does this). Safari
    // (first seen after the macOS 27.3 update, Dec 2026) instead drops the
    // whole stack back to the element's resting style while one waits. For
    // the dot that's opacity 0, so it vanished for the whole arc while the
    // bounce waited above it. So the dot's steps are chained (each started
    // when the one before ends, see after()), and the new link's knock +
    // settle are one animation. The text animations below keep their delays:
    // each text element has only one animation of the trip at a time.
    private startTrip(from: string, to: string) {
        const F = this.parts(from);
        const T = this.parts(to);
        if (!F || !T) {
            this.shown = to;
            return;
        }
        const id = ++this.runId;
        this.phase = "trip";
        this.pending = null;
        this.sped = false;

        // Read both links' current size BEFORE switching their CSS transition
        // off: React has already applied the new classes, and this captures
        // what's actually on screen (e.g. 14px for a hovered link).
        const startF = this.scaleOf(F.scale);
        const startT = this.scaleOf(T.scale);
        // Clicked with the mouse: the new link is mid (or done with) its hover
        // grow. Leave its CSS transition running so the grow never stalls;
        // only keyboard / back-forward trips need the dot to grow it at the hit.
        const tHovered = T.link.matches(":hover");
        const oldText = this.textAnims;
        const oldDot = this.dotAnims;
        this.textAnims = [];
        this.dotAnims = [];
        this.setBusy(tHovered ? [F.link] : [F.link, T.link]);

        // Timeline (ms from now).
        const wakeT = this.dotAwake ? 0 : ms(M.wakeDuration);
        const departT = wakeT;
        const hitT = departT + ms(M.travelDuration);
        const settleT = hitT + ms(M.hitDuration);

        const rF = this.rest(from);
        const rT = this.rest(to);
        const landX = T.link.offsetLeft - M.landingOffset;

        // Text: fill "both" holds the first keyframe during the delay (so the
        // old link stays black until the dot leaves, the new one grey until
        // it's hit) and the last one afterwards.
        const text = (el: HTMLElement, kf: Keyframe[], o: KeyframeAnimationOptions) =>
            this.textAnims.push(el.animate(kf, { fill: "both", ...o }));

        // Old link: tug left and spring back, shrink, drain right → left.
        text(
            F.shift,
            [
                { transform: "translateX(0px)", easing: ease(M.easeAppear) },
                {
                    transform: `translateX(${-M.tugDistance}px)`,
                    offset: 0.35,
                    easing: ease(M.easeImpact),
                },
                { transform: "translateX(0px)" },
            ],
            { delay: departT, duration: ms(M.drainDuration) },
        );
        text(F.scale, [{ scale: startF }, { scale: "1" }], {
            delay: departT,
            duration: ms(M.drainDuration),
            easing: ease(M.easeAppear),
        });
        text(F.ink, [{ clipPath: CLIP_SHOWN }, { clipPath: CLIP_HIDDEN }], {
            delay: departT,
            duration: ms(M.drainDuration),
            easing: ease(M.easeInk),
        });

        // New link: knocked right, grows to 14px if it wasn't already
        // (keyboard / back-forward), inked left → right, then settles back.
        // Knock and settle are ONE animation with two segments (each keyframe
        // carries the easing of the segment after it), not two stacked ones:
        // see "Safari" above startTrip for why nothing may wait on top.
        const knockEnd = ms(M.hitDuration) / (settleT + ms(M.settleDuration) - hitT);
        text(
            T.shift,
            [
                { transform: "translateX(0px)", easing: ease(M.easeAppear) },
                {
                    transform: `translateX(${M.hitDistance}px)`,
                    offset: knockEnd,
                    easing: ease(M.easeImpact),
                },
                { transform: "translateX(0px)" },
            ],
            {
                delay: hitT,
                duration: settleT + ms(M.settleDuration) - hitT,
            },
        );
        if (!tHovered) {
            text(T.scale, [{ scale: startT }, { scale: ACTIVE_SCALE }], {
                delay: hitT,
                duration: ms(M.hitDuration),
                easing: ease(M.easeAppear),
            });
        }
        text(T.ink, [{ clipPath: CLIP_HIDDEN }, { clipPath: CLIP_SHOWN }], {
            delay: hitT,
            duration: ms(M.inkDuration),
            easing: ease(M.easeInk),
        });

        // Dot: wake (skipped if already awake from hover), arc, bounce back.
        // Each step is started when the one before it ends (see "Safari"
        // above startTrip), timed to that exact moment so it stays in step
        // with the text. fill "forwards" holds each step's last frame until
        // the next one takes over, so there's never a gap.
        const travel = () =>
            this.animateDot(this.arc(rF.x, rF.y, landX, rT.y), {
                duration: ms(M.travelDuration),
                easing: ease(M.easeTravel),
            });
        const bounce = () =>
            this.animateDot(
                [
                    { transform: this.at(landX, rT.y, 1), opacity: 1 },
                    { transform: this.at(rT.x, rT.y, 1), opacity: 1 },
                ],
                { duration: ms(M.hitDuration), easing: ease(M.easeAppear) },
            );
        const first = this.dotAwake
            ? travel() // its first frame is the resting spot the dot is on
            : this.after(
                  this.animateDot(
                      [{ transform: this.at(rF.x, rF.y, 1), opacity: 1 }],
                      { duration: wakeT, easing: ease(M.easeWake) },
                  ),
                  id,
                  travel,
              );
        const last = this.after(first, id, bounce);

        // Only now drop the previous trip's animations: the new ones are
        // already holding the screen, so there's no frame in between.
        this.cancel(oldText);
        this.cancel(oldDot);
        this.park(from);
        this.dotAwake = true;
        this.shown = to;

        // The trip ends when the text and the dot's last step (the bounce,
        // which only exists once the steps before it have played) are done.
        Promise.all([
            allFinished(this.textAnims),
            last.then((a) => (a ? allFinished([a]) : false)),
        ]).then(([textOk, dotOk]) => {
            if (textOk && dotOk && !this.destroyed && id === this.runId)
                this.endTrip();
        });
    }

    private endTrip() {
        const to = this.shown!;
        const next = this.pending;
        this.pending = null;

        // A click arrived mid-trip: carry straight on, no fade in between.
        if (next && next !== to) {
            this.startTrip(to, next);
            return;
        }

        // The new link has settled: hand the screen back to the classes
        // (they already show the final state).
        this.cancel(this.textAnims);
        this.setBusy([]);

        // Mouse resting on another page link (moved there mid-trip): that's a
        // hover, so the dot stays awake beside the new page instead of
        // fading. It's already there, held by the bounce animation.
        const hovered = this.hoveredLink();
        if (hovered && hovered !== to) {
            this.runId++;
            this.phase = "idle";
            this.park(to);
            return;
        }

        // Otherwise (mouse on the new page, or outside the nav): fade out.
        const id = ++this.runId;
        this.phase = "fade";
        this.dotAwake = false;
        const r = this.rest(to);
        const fade = this.animateDot(
            [{ transform: this.at(r.x, r.y, HIDDEN_SCALE), opacity: 0 }],
            { duration: ms(M.fadeDuration), easing: ease(M.easeAppear) },
        );
        allFinished([fade]).then((ok) => {
            if (!ok || this.destroyed || id !== this.runId) return;
            this.park(to);
            this.cancel(this.dotAnims);
            this.phase = "idle";
        });
    }

    // ── Helpers ────────────────────────────────────────────────────────

    // Interrupt the after-trip fade and go idle, so a hover can wake the dot.
    // The wake animates from wherever the fading dot is, so nothing jumps.
    private stopFade() {
        this.runId++; // the fade's "finished" callback is now stale
        this.phase = "idle";
        if (this.latest) this.park(this.latest);
    }

    // The page link under the mouse right now, if any. Only trusted while a
    // real mouse is in the nav (touch screens can leave a sticky :hover).
    private hoveredLink(): string | null {
        if (!this.mouseInNav) return null;
        const link = this.nav.querySelector<HTMLElement>(
            "[data-page-link]:hover",
        );
        return link?.dataset.pageLink ?? null;
    }

    private animateDot(kf: Keyframe[], o: KeyframeAnimationOptions) {
        const a = this.dot.animate(kf, { fill: "forwards", ...o });
        // A step chained in after a second click sped the trip up plays at
        // that speed too.
        if (this.phase === "trip" && this.sped) {
            a.playbackRate = 1 / M.queuedTripSpeed;
        }
        this.dotAnims.push(a);
        return a;
    }

    // Starts the next dot step (make) when `prev` ends, with its start time
    // set to the exact moment prev ended, not the frame the browser gets
    // round to telling us. So the chain keeps the same timing as one
    // scheduled timeline. Gives null if prev was cancelled or a newer trip
    // took over meanwhile.
    private after(
        prev: Animation | Promise<Animation | null>,
        id: number,
        make: () => Animation,
    ): Promise<Animation | null> {
        return Promise.resolve(prev).then((p) =>
            p
                ? p.finished.then(
                      () => {
                          if (this.destroyed || id !== this.runId) return null;
                          const start = p.startTime;
                          const end = p.effect?.getComputedTiming().endTime;
                          const next = make();
                          if (start !== null && end !== undefined) {
                              next.startTime =
                                  Number(start) + Number(end) / p.playbackRate;
                          }
                          return next;
                      },
                      () => null,
                  )
                : null,
        );
    }

    // The arc: x eases from the resting spot to the landing spot while
    // swinging arcBulge px left (a half sine), y goes straight down/up. So
    // the bulge is the same for every trip; only the height changes.
    private arc(x0: number, y0: number, x1: number, y1: number): Keyframe[] {
        const steps = 12;
        return Array.from({ length: steps + 1 }, (_, i) => {
            const t = i / steps;
            const x = x0 + (x1 - x0) * t - M.arcBulge * Math.sin(Math.PI * t);
            const y = y0 + (y1 - y0) * t;
            return { transform: this.at(x, y, 1), opacity: 1 };
        });
    }

    // Dot transform for a centre point (x, y) relative to the nav.
    private at(x: number, y: number, scale: number) {
        const half = M.dotSizeAwake / 2;
        return `translate(${x - half}px, ${y - half}px) scale(${scale})`;
    }

    // The dot's resting spot next to a link.
    private rest(href: string) {
        const link = this.parts(href)?.link;
        if (!link) return { x: 0, y: 0 };
        return {
            x: link.offsetLeft - M.restOffset,
            y: link.offsetTop + link.offsetHeight / 2,
        };
    }

    // The dot's base style (what shows when no animation runs): hidden size,
    // at a link's resting spot. Invisible either way (opacity-0 class), but it
    // means the next "from wherever it is now" animation starts in the right
    // place.
    private park(href: string) {
        const r = this.rest(href);
        this.dot.style.transform = this.at(r.x, r.y, HIDDEN_SCALE);
    }

    private scaleOf(el: HTMLElement) {
        const s = getComputedStyle(el).scale;
        return !s || s === "none" ? "1" : s.split(" ")[0];
    }

    private setBusy(links: HTMLElement[]) {
        for (const l of this.busy) {
            if (!links.includes(l)) delete l.dataset.dotBusy;
        }
        for (const l of links) l.dataset.dotBusy = "";
        this.busy = links;
    }

    private cancel(anims: Animation[]) {
        for (const a of anims) {
            a.finished.catch(noop);
            a.cancel();
        }
        anims.length = 0;
    }

    private parts(href: string): LinkParts | null {
        const link = this.nav.querySelector<HTMLElement>(
            `[data-page-link="${href}"]`,
        );
        return link ? this.partsOf(link) : null;
    }

    private partsOf(link: HTMLElement): LinkParts {
        return {
            link,
            shift: link.querySelector<HTMLElement>("[data-shift]")!,
            scale: link.querySelector<HTMLElement>("[data-scale]")!,
            ink: link.querySelector<HTMLElement>("[data-ink]")!,
        };
    }
}
