// A row of cards that scrolls sideways, inside PageColumn's 600px column.
// Used by the case study's "What I did" and "Impact" (Figma 1573:165284).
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
export default function CardStrip({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <div
            tabIndex={0}
            role="region"
            aria-label={label}
            className="-ml-(--column-left) flex w-[calc(100cqw+var(--gutter-r))] max-w-none snap-x snap-mandatory scroll-pl-(--column-left) items-stretch gap-4 overflow-x-auto pl-(--column-left) pr-[calc(var(--column-left)+var(--gutter-r))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden min-[900px]:-ml-[calc(var(--column-left)+var(--sidebar-w))] min-[900px]:w-[calc(100cqw+var(--gutter-r)+var(--sidebar-w))] min-[900px]:scroll-pl-[calc(var(--column-left)+var(--sidebar-w))] min-[900px]:pl-[calc(var(--column-left)+var(--sidebar-w))]"
        >
            {children}
        </div>
    );
}
