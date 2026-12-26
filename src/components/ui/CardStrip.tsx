"use client";

// A row of cards that scrolls sideways, inside PageColumn's 600px column,
// with its section heading and the chevron buttons (ScrollButtons) above it.
// Used by the case study's "What I did" and "Impact" (Figma 1573:165284;
// buttons 1698:41811).
// Copied from /bland's CardSection (that route keeps its own copy), minus the
// right-edge fade: none for now, Arsh will design that edge later.
//
// The row breaks out of the column on both sides:
//   • left: back by the column's left margin (--column-left), so cards that
//     scroll past the column slide away under the sidebar.
//   • right: as wide as PageColumn's wrapper (100cqw) plus its right gutter
//     (--gutter-r), so it reaches the window's right edge.
// Both values come from the column utilities in globals.css.
// From 900px, where the sidebar shows, the left side reaches another 200px
// (the sidebar's width, --sidebar-w in globals.css) to the window's left edge, so
// cards slide under the sidebar's gradient and blur instead of being cut off
// at its edge. The left padding and snap line grow by the same amount, so the
// cards still rest on the column's left edge.
//
// The left padding is that same margin, so the first card starts on the
// column's left edge, like Figma. The right padding mirrors it: the column's
// right margin inside the wrapper (the column is centred, so that's
// --column-left again) plus the gutter. So at the end of the scroll, the last
// card's right edge lines up with the column's right edge.
// Scroll snapping: every card stops with its left edge on the left line
// (scroll-padding-left tells the browser where the line is; the cards opt in
// with snap-start). The last card can't reach that line, so the row simply
// ends where the right padding says.
//
// It's a keyboard-focusable region (tabIndex 0) so arrow keys can scroll it,
// named after the section for screen readers. The scrollbar is hidden to
// match Figma; trackpads, touch, shift + wheel and the keyboard still scroll.
// Cards stretch to the tallest one in the row (items-stretch), so a row reads
// as one even line on a phone, where card height follows the text.
//
// The buttons: each click moves the row to the next or previous card's snap
// position (where that card's left edge meets the left line), measured from
// the cards themselves, so it fits both the 480px cards and the narrower phone
// cards. Positions are clamped to the end of the scroll, since the last card
// can't reach the line. Clicks made while the row is still gliding count from
// where it's heading, so two quick clicks move two cards. The browser's own
// smooth scroll does the glide; snapping makes sure it stops on a card.
// canPrev / canNext follow the scroll position however the row is scrolled
// (buttons, trackpad, keyboard), checked once per frame while it scrolls and
// whenever the row changes size. Before the script runs, the row is at its
// start: Previous off, Next on.
import { useEffect, useId, useRef, useState } from "react";

import ScrollButtons from "@/components/ui/ScrollButtons";

export default function CardStrip({
    heading,
    children,
}: {
    heading: string;
    children: React.ReactNode;
}) {
    const rowRef = useRef<HTMLDivElement>(null);
    const rowId = useId();
    // Where a button-started glide is heading; null when the row is at rest.
    const target = useRef<number | null>(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    useEffect(() => {
        const row = rowRef.current;
        if (!row) return;
        let frame = 0;
        const update = () => {
            frame = 0;
            const max = row.scrollWidth - row.clientWidth;
            const x = row.scrollLeft;
            setCanPrev(x > 1);
            setCanNext(x < max - 1);
            if (target.current !== null && Math.abs(x - target.current) <= 1) {
                target.current = null;
            }
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        const settle = () => {
            target.current = null;
            update();
        };
        // The person takes over (wheel, trackpad, touch, pointer, keys):
        // forget the button target, so the next click counts from wherever
        // they leave the row. Needed where scrollend isn't sent (older Safari).
        const takeOver = () => {
            target.current = null;
        };
        const inputs = ["wheel", "touchstart", "pointerdown", "keydown"];
        update();
        row.addEventListener("scroll", schedule, { passive: true });
        row.addEventListener("scrollend", settle);
        for (const type of inputs) {
            row.addEventListener(type, takeOver, { passive: true });
        }
        const resize = new ResizeObserver(schedule);
        resize.observe(row);
        return () => {
            cancelAnimationFrame(frame);
            row.removeEventListener("scroll", schedule);
            row.removeEventListener("scrollend", settle);
            for (const type of inputs) {
                row.removeEventListener(type, takeOver);
            }
            resize.disconnect();
        };
    }, []);

    const go = (direction: 1 | -1) => {
        const row = rowRef.current;
        if (!row) return;
        const max = row.scrollWidth - row.clientWidth;
        const lineOffset =
            parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
        const rowLeft = row.getBoundingClientRect().left;
        const stops = Array.from(row.children, (card) =>
            Math.min(
                max,
                Math.max(
                    0,
                    card.getBoundingClientRect().left -
                        rowLeft +
                        row.scrollLeft -
                        lineOffset,
                ),
            ),
        );
        const from = target.current ?? row.scrollLeft;
        const to =
            direction > 0
                ? stops.find((stop) => stop > from + 1)
                : stops.findLast((stop) => stop < from - 1);
        if (to === undefined) return;
        target.current = to;
        row.scrollTo({ left: to, behavior: "smooth" });
    };

    return (
        <>
            <div className="flex items-center justify-between gap-4 px-6">
                <h2 className="text-[20px] text-textPrimary">{heading}</h2>
                <ScrollButtons
                    canPrev={canPrev}
                    canNext={canNext}
                    onPrev={() => go(-1)}
                    onNext={() => go(1)}
                    controls={rowId}
                />
            </div>
            <div
                ref={rowRef}
                id={rowId}
                tabIndex={0}
                role="region"
                aria-label={heading}
                className="-ml-(--column-left) flex w-[calc(100cqw+var(--gutter-r))] max-w-none snap-x snap-mandatory scroll-pl-(--column-left) items-stretch gap-4 overflow-x-auto pl-(--column-left) pr-[calc(var(--column-left)+var(--gutter-r))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[900px]:-ml-[calc(var(--column-left)+var(--sidebar-w))] min-[900px]:w-[calc(100cqw+var(--gutter-r)+var(--sidebar-w))] min-[900px]:scroll-pl-[calc(var(--column-left)+var(--sidebar-w))] min-[900px]:pl-[calc(var(--column-left)+var(--sidebar-w))]"
            >
                {children}
            </div>
        </>
    );
}
