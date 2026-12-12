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
// Cards stretch to the tallest one in the row (items-stretch), so a row
// reads as one even line on a phone, where card height follows the text.
//
// The right-edge fade (Figma "rightEdgeFade") is a CSS gradient from
// see-through to the page colour, laid over the row's right edge. It's 152px
// at 1440 and scales with the screen below that (10.56vw = 152 / 1440).
// Below 640px it's hidden: there the next card peeks in from the right, and
// the fade would hide the peek that shows the row scrolls.
//
// The opacity eases in and out (smoothstep: 0, 3, 10, 22, 35, 50, 65, 78,
// 90, 97, 100%) instead of rising in a straight line. A straight ramp reads
// as a visible edge where it starts; easing hides where the fade begins and
// ends. color-mix(var(--color-page) N%, transparent) is the page colour at
// N% opacity, so it follows the token if the page colour ever changes.
const fadeStops = [0, 3, 10, 22, 35, 50, 65, 78, 90, 97, 100];
const fade = `linear-gradient(to right, ${fadeStops
    .map(
        (a, i) =>
            `color-mix(in srgb, var(--color-page) ${a}%, transparent) ${i * 10}%`,
    )
    .join(", ")})`;

export default function CardSection({ section }: { section: CardSectionData }) {
    const edge = "max(16px, calc((100% - 600px) / 2))";
    const end = `max(0px, calc(100% - ${edge} - ${cardWidth}))`;
    return (
        <section className="flex w-full flex-col items-start pb-6">
            <Column>
                <SectionHeader title={section.title} subtitle={section.subtitle} />
            </Column>
            <div className="relative w-full">
                <div
                    tabIndex={0}
                    role="region"
                    aria-label={section.title}
                    className="flex w-full snap-x snap-mandatory items-stretch gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(152px,10.56vw)] min-[640px]:block"
                    style={{ backgroundImage: fade }}
                />
            </div>
        </section>
    );
}
