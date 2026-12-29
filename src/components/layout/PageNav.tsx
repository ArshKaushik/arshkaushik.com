"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { pageNavLinks } from "@/lib/content";
import { DotEngine } from "@/components/motion/pageNavSwitch/DotEngine";
import { navDotMotion as M } from "@/components/motion/pageNavSwitch/settings";
import { playClick } from "@/components/sound/click";

// The sidebar's page links (Index / Experiments / About) with the dot
// micro-interaction: when the active page changes, a small black dot pulls the
// black out of the old link, travels in a leftward arc, and hits the new link,
// handing the black over. Figma: section "page-route-click-interaction".
//
// This file is only the markup. The motion lives in
// src/components/motion/pageNavSwitch/: DotEngine.ts (the animation code) and
// settings.ts (every tunable number).
//
// How it's built:
// - React renders the links in their FINAL state (active = black, ×1.1667).
//   The data-* attributes below are the handles DotEngine animates through.
// - The engine is created once when the nav mounts. React only tells it "the
//   active page is now X" (goTo) and forwards hover events.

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
                        className="group/link flex h-7 w-[120px] items-center whitespace-nowrap text-[12px]"
                        // The click sound (src/components/sound/click.ts).
                        // onClick also fires for Enter on a focused link.
                        onClick={playClick}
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
