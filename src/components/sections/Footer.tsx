import { footerText } from "@/lib/content";

// mt-auto: the footer takes all the column's leftover height above it, so on
// a page shorter than the window it sits at the bottom (40px up on desktop,
// level with the sidebar's last link), and on a long page it just follows the
// content at the column's 64px gap. Works in any full-height flex column
// (PageColumn, the Experiments page). Like Figma's "space between", but only
// the footer moves: space-between would also spread the other sections apart.
export default function Footer() {
    return (
        <footer className="mt-auto flex w-full items-start px-6">
            <p className="text-[14px] leading-[17px] text-textSecondaryPage">{footerText}</p>
        </footer>
    );
}
