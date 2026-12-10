import type { CardSectionData } from "../_content/types";
import Column from "./Column";
import SectionHeader from "./SectionHeader";
import ProofCard, { cardWidth } from "./ProofCard";

// A card section (2, 4, 5 and 6): its header in the 600px Column, then the
// cards in a row that scrolls sideways (Figma "cardScroll", 16px gap).
//
// The row is full width so it can reach the screen's right edge. Its left
// padding (`edge`) equals the space beside the Column, so the first card
// lines up with the column's left edge as in Figma. Never less than 16px, so
// cards don't touch the screen edge on a phone.
//
// Scroll snapping: every card stops with its left edge on that same line
// (scroll-padding-left = edge tells the browser where the line is; the cards
// opt in with snap-start in ProofCard). The right padding is exactly what the
// last card needs to reach that line and no more: the row's width, minus the
// left padding, minus one card. So the row can't scroll past its last card.
//
// It's a keyboard-focusable region (tabIndex 0) so arrow keys can scroll it,
// named after the section for screen readers. The scrollbar is hidden to
// match Figma; trackpads, touch, shift + wheel and the keyboard still scroll.
//
// The right-edge fade is Figma's own "rightEdgeFade" image (a page-coloured
// gradient), laid over the row's right edge. It shows 152px at 1440 and
// scales with the screen below that (10.56vw = 152 / 1440) so it doesn't
// swallow cards on a phone.
export default function CardSection({ section }: { section: CardSectionData }) {
    const edge = "max(16px, calc((100% - 600px) / 2))";
    const end = `max(0px, calc(100% - ${edge} - ${cardWidth}))`;
    return (
        <section className="flex w-full flex-col items-start pb-6">
            <Column>
                <SectionHeader title={section.title} subtitle={section.subtitle} />
            </Column>
            {/* overflow-x-clip: the fade hangs 32px past the screen edge (see
                below). Clipping hides that part without adding a page-wide
                sideways scroll. */}
            <div className="relative w-full overflow-x-clip">
                <div
                    tabIndex={0}
                    role="region"
                    aria-label={section.title}
                    className="flex w-full snap-x snap-mandatory items-start gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    // Inline styles, not Tailwind classes: the values are
                    // built from variables, which Tailwind can't see.
                    style={{
                        paddingLeft: edge,
                        paddingRight: end,
                        scrollPaddingLeft: edge,
                    }}
                >
                    {section.cards.map((card) => (
                        <ProofCard key={card.title} card={card} />
                    ))}
                </div>
                {/* 32px wider than Figma's 152px and shifted 32px past the
                    screen's right edge. The image's last columns are only
                    almost opaque, so a sliver of card text could show through
                    right at the edge; pushing that part off-screen leaves only
                    the solid end visible. The on-screen fade is still 152px. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- decorative Figma asset */}
                <img
                    src="/bland/right-edge-fade.png"
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 -right-8 h-full w-[calc(min(152px,10.56vw)+32px)] object-cover"
                />
            </div>
        </section>
    );
}
