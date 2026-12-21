// The centered 600px content column shared by the column pages (Home, About):
// the 40px top inset and bottom padding that clears the mobile / tablet nav
// pills. id="content" is the skip link's target in layout.tsx.
//
// rails (default true): About's look — dashed side rails, 24px gaps, and
// overflow-clip so nothing pokes past the rails. Home passes rails={false}
// (Figma 1519:113971): no rails, Figma's 32 / 64 / 40 spacing, and no clip,
// because the case-study cards reach out of the column into the right margin.
//
// The wrapper div carries snap-gutter-r (the phantom right gutter the column
// is centered against, see globals.css). It used to sit on layout.tsx's
// wrapper around every page, but the Experiments page isn't a 600px column
// and needs a flat 40px gutter instead, so each layout now owns its own.
// @container makes the wrapper a size container: its width (100cqw) is the
// space the column is centered in, which CaseStudyCard uses to work out how
// far it may reach right.
export default function PageColumn({
    rails = true,
    children,
}: {
    rails?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="@container flex w-full min-w-0 items-start snap-gutter-r">
            <main
                id="content"
                className={`relative flex min-h-screen flex-col items-start pb-44 snap-center-x min-[600px]:pb-[140px] ${
                    rails
                        ? "gap-6 overflow-clip [overflow-clip-margin:2px] pt-10 after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:dashed after:dash-x min-[900px]:pb-0"
                        : "gap-16 pt-8 min-[900px]:pb-10"
                }`}
            >
                {children}
            </main>
        </div>
    );
}
