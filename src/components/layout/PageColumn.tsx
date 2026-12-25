// The centered 600px content column shared by the column pages (Home, About):
// Figma's 32px top inset, 64px between sections and 40px at the bottom on
// desktop, plus the bottom padding that clears the mobile / tablet nav pills.
// No dashed rails or overflow clip (removed in the 2026 refresh, Figma
// 1519:113971 and 1557:156792), so the home case-study cards can reach out of
// the column into the right margin. id="content" is the skip link's target in
// layout.tsx.
//
// The wrapper div carries snap-gutter-r (the phantom right gutter the column
// is centered against, see globals.css). It used to sit on layout.tsx's
// wrapper around every page, but the Experiments page isn't a 600px column
// and needs a flat 40px gutter instead, so each layout now owns its own.
// @container makes the wrapper a size container: its width (100cqw) is the
// space the column is centered in, which CaseStudyCard uses to work out how
// far it may reach right.
export default function PageColumn({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="@container flex w-full min-w-0 items-start snap-gutter-r">
            <main
                id="content"
                className="relative flex min-h-screen flex-col items-start gap-16 pt-8 pb-44 snap-center-x min-[600px]:pb-[140px] min-[900px]:pb-10"
            >
                {children}
            </main>
        </div>
    );
}
