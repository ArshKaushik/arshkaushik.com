"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { pageNavLinks } from "@/lib/content";
import { navDotMotion as M } from "./navDotMotion";

// The sidebar's page links (Index / Experiments / About) with the dot
// micro-interaction: when the active page changes, a small black dot pulls the
// black out of the old link, travels in a leftward arc, and hits the new link,
// handing the black over. Figma: section "page-route-click-interaction".
// Every tunable number lives in navDotMotion.ts.
//
// How it's built:
// - React renders the links in their FINAL state (active = black, ×1.1667).
//   The motion is layered on top with the browser's Web Animations API
//   (element.animate). Animations override the classes while they run; when
//   they're cancelled at the end, the classes underneath already match, so
//   nothing jumps. animate() runs transform/opacity/clip-path off the main
//   thread, so it stays smooth while Next is loading the new page.
// - All of that imperative work lives in the DotEngine class below, created
//   once when the nav mounts. React only tells it "the active page is now X"
//   (goTo) and forwards hover events.

// 14px ÷ 12px: the active link is the 12px label scaled up, the same trick the
// hover already used (see NavLink.tsx), so hover → active never jumps.
const ACTIVE_SCALE = "1.1667";

export default function PageNav({ current }: { current: string }) {
    const navRef = useRef<HTMLElement>(null);
    const dotRef = useRef<HTMLSpanElement>(null);
    const engineRef = useRef<DotEngine | null>(null);

    // Create the engine once. useLayoutEffect (not useEffect) runs after React
    // updates the DOM but BEFORE the browser paints, so the engine can put the
    // old look back on screen before the new classes are ever seen.
    useLayoutEffect(() => {
        const engine = new DotEngine(navRef.current!, dotRef.current!);
        engineRef.current = engine;
        return () => {
            engine.destroy();
            engineRef.current = null;
        };
    }, []);

    // Every change of active page (click, keyboard, back/forward, the name
    // link) arrives here. Same page → the engine ignores it.
    useLayoutEffect(() => {
        engineRef.current?.goTo(current);
    }, [current]);

    return (
        <nav
            ref={navRef}
            className="relative flex w-full flex-col items-start gap-2"
            onPointerLeave={() => engineRef.current?.leaveNav()}
        >
            {pageNavLinks.map((link) => {
                const active = link.href === current;
                return (
                    <Link
                        key={link.label}
                        href={link.href}
                        data-page-link={link.href}
                        aria-current={active ? "page" : undefined}
                        className="group/link flex h-7 w-[180px] items-center whitespace-nowrap text-[12px]"
                        onPointerEnter={(e) =>
                            engineRef.current?.hoverLink(
                                link.href,
                                e.pointerType,
                            )
                        }
                    >
                        {/* Outer span: only the tug/knock (translateX). */}
                        <span data-shift className="inline-block">
                            {/* Inner span: only the 12↔14 size (scale). Hover
                                grows a non-active link but keeps it grey; the
                                black only ever arrives with the dot.
                                data-dot-busy (set by the engine) switches the
                                CSS transition off while the dot animates it. */}
                            <span
                                data-scale
                                className={`relative inline-block origin-left transition-[scale] duration-[520ms] ease-spring-gentle group-data-[dot-busy]/link:transition-none ${
                                    active
                                        ? "scale-[1.1667]"
                                        : "group-hover/link:scale-[1.1667]"
                                }`}
                            >
                                <span className="text-textSecondaryPage">
                                    {link.label}
                                </span>
                                {/* A black copy laid over the grey label and
                                    cut with clip-path. Uncovering it left →
                                    right is the "ink"; covering it right →
                                    left is the "drain". aria-hidden so screen
                                    readers read the label once. */}
                                <span
                                    data-ink
                                    aria-hidden
                                    className="pointer-events-none absolute inset-0 select-none text-textPrimary"
                                    style={{
                                        clipPath: active
                                            ? "inset(0 0 0 0)"
                                            : "inset(0 100% 0 0)",
                                    }}
                                >
                                    {link.label}
                                </span>
                            </span>
                        </span>
                    </Link>
                );
            })}

            {/* The dot. Always in the DOM, invisible (opacity-0) at rest; the
                engine positions it with transform. */}
            <span
                ref={dotRef}
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 rounded-full bg-textPrimary opacity-0"
                style={{ width: M.dotSizeAwake, height: M.dotSizeAwake }}
            />
        </nav>
    );
}

// ───────────────────────────────────────────────────────────────────────────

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

class DotEngine {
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
        if (pointerType !== "mouse" || this.phase !== "idle") return;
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
        text(
            T.shift,
            [
                { transform: "translateX(0px)" },
                { transform: `translateX(${M.hitDistance}px)` },
            ],
            {
                delay: hitT,
                duration: ms(M.hitDuration),
                easing: ease(M.easeAppear),
            },
        );
        text(
            T.shift,
            [
                { transform: `translateX(${M.hitDistance}px)` },
                { transform: "translateX(0px)" },
            ],
            {
                delay: settleT,
                duration: ms(M.settleDuration),
                easing: ease(M.easeImpact),
                fill: "forwards", // not "both": the knock owns the shift until now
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

        // Dot: wake (instant if already awake from hover), arc, bounce back.
        // fill "forwards" so each step takes over only when it starts.
        this.animateDot([{ transform: this.at(rF.x, rF.y, 1), opacity: 1 }], {
            duration: wakeT,
            easing: ease(M.easeWake),
        });
        this.animateDot(this.arc(rF.x, rF.y, landX, rT.y), {
            delay: departT,
            duration: ms(M.travelDuration),
            easing: ease(M.easeTravel),
        });
        this.animateDot(
            [
                { transform: this.at(landX, rT.y, 1), opacity: 1 },
                { transform: this.at(rT.x, rT.y, 1), opacity: 1 },
            ],
            {
                delay: hitT,
                duration: ms(M.hitDuration),
                easing: ease(M.easeAppear),
            },
        );

        // Only now drop the previous trip's animations: the new ones are
        // already holding the screen, so there's no frame in between.
        this.cancel(oldText);
        this.cancel(oldDot);
        this.park(from);
        this.dotAwake = true;
        this.shown = to;

        allFinished([...this.textAnims, ...this.dotAnims]).then((ok) => {
            if (ok && !this.destroyed && id === this.runId) this.endTrip();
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
        // (they already show the final state) and fade the dot out.
        this.cancel(this.textAnims);
        this.setBusy([]);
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

    private animateDot(kf: Keyframe[], o: KeyframeAnimationOptions) {
        const a = this.dot.animate(kf, { fill: "forwards", ...o });
        this.dotAnims.push(a);
        return a;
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

    private allParts(): LinkParts[] {
        return Array.from(
            this.nav.querySelectorAll<HTMLElement>("[data-page-link]"),
        ).map((l) => this.partsOf(l));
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
