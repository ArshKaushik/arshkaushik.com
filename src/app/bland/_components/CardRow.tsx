"use client";

import { useEffect, useId, useRef, useState } from "react";
import Column from "./Column";
import SectionHeader from "./SectionHeader";
import ScrollButtons from "./ScrollButtons";

// The interactive part of a card section (see CardSection): the header, with
// the chevron buttons on the subtitle's line, and the row they move. The
// cards come in as children, rendered on the server; the row's layout values
// come from CardSection.
//
// The button logic is copied from src/components/ui/CardStrip.tsx (the case
// study rows), so /bland stays self-contained. Each click moves the row to
// the next or previous card's snap position, measured from the cards
// themselves and clamped to the end of the scroll (the last card can't reach
// the line). Clicks made while the row is still gliding count from where it's
// heading, so two quick clicks move two cards. The browser's own smooth
// scroll does the glide; snapping makes sure it stops on a card.
// canPrev / canNext follow the scroll position however the row is scrolled,
// checked once per frame while it scrolls and whenever the row changes size.
// Before the script runs, the row is at its start: Previous off, Next on.
export default function CardRow({
    title,
    subtitle,
    rowStyle,
    fade,
    children,
}: {
    title: string;
    subtitle: string;
    rowStyle: React.CSSProperties;
    fade: React.ReactNode;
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
        // Where the snap line sits. Read from padding-left, not
        // scroll-padding-left: here both are the same value (CardSection's
        // `edge`), but it's written with a percentage, and the browser only
        // reports padding back in pixels; scroll-padding comes back as the
        // raw percentage formula.
        const lineOffset = parseFloat(getComputedStyle(row).paddingLeft) || 0;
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
            <Column>
                <SectionHeader
                    title={title}
                    subtitle={subtitle}
                    aside={
                        <ScrollButtons
                            canPrev={canPrev}
                            canNext={canNext}
                            onPrev={() => go(-1)}
                            onNext={() => go(1)}
                            controls={rowId}
                        />
                    }
                />
            </Column>
            <div className="relative w-full">
                <div
                    ref={rowRef}
                    id={rowId}
                    tabIndex={0}
                    role="region"
                    aria-label={title}
                    className="flex w-full snap-x snap-mandatory items-stretch gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    style={rowStyle}
                >
                    {children}
                </div>
                {fade}
            </div>
        </>
    );
}
