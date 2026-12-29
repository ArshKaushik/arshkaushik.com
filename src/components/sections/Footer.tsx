import { footerText, lastUpdated, siteVersion } from "@/lib/content";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-29" → "29th Dec, 2026". Read from the text itself, not through
// Date, so the visitor's time zone can't shift it a day.
function formatDate(iso: string) {
    const [year, month, day] = iso.split("-").map(Number);
    const tens = day % 100;
    const suffix = tens >= 11 && tens <= 13 ? "th" : ["th", "st", "nd", "rd"][day % 10] ?? "th";
    return `${day}${suffix} ${MONTHS[month - 1]}, ${year}`;
}

// mt-auto: the footer takes all the column's leftover height above it, so on
// a page shorter than the window it sits at the bottom (40px up on desktop,
// level with the sidebar's last link), and on a long page it just follows the
// content at the column's 64px gap. Works in any full-height flex column
// (PageColumn, the Experiments page). Like Figma's "space between", but only
// the footer moves: space-between would also spread the other sections apart.
//
// The copyright sits left and the version + last-updated date right (Figma's
// space-between on this one row). <time dateTime> gives the date in a form
// machines can read too.
export default function Footer() {
    return (
        <footer className="mt-auto flex w-full items-start justify-between gap-4 px-6 text-[14px] leading-[17px] text-textSecondaryPage">
            <p>{footerText}</p>
            <p className="text-right">
                {siteVersion} • <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
            </p>
        </footer>
    );
}
