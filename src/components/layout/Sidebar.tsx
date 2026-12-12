"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { identity, navLinks, pageNavLinks } from "@/lib/content";
import { currentPageHref } from "@/lib/nav";
import NavLink from "@/components/ui/NavLink";
import BottomNavPill from "./BottomNavPill";

export default function Sidebar() {
    const pathname = usePathname();
    // On a case-study page below 900px, CaseStudyOverlay's own BackNav pill
    // takes the bottom pill's exact spot (fixed bottom-5 left-1/2). The pill
    // isn't rendered there at all rather than left underneath by stacking
    // order (z-40 vs BackNav's z-50), which is fragile on real touch hardware.
    // The résumé (/resume) gets the same treatment: its overlay brings its own
    // BackNav pill too.
    const isResumeRoute = pathname.startsWith("/resume");
    const isOverlayRoute = pathname.startsWith("/work/") || isResumeRoute;

    // The résumé overlay opens over whichever page you were on (home or
    // About), so the highlighted link should stay on THAT page. Mapping
    // /resume itself would always say "/" — wrong when it was opened from
    // About. So remember the last page that wasn't the résumé.
    // Setting state while rendering is React's documented way to update state
    // from a changed value (here, the pathname) without an extra effect pass.
    const [lastPage, setLastPage] = useState(() => currentPageHref(pathname));
    if (!isResumeRoute && currentPageHref(pathname) !== lastPage) {
        setLastPage(currentPageHref(pathname));
    }
    const current = isResumeRoute ? lastPage : currentPageHref(pathname);

    // /bland is an unlisted page with its own design and no sidebar or bottom
    // pill. Its Resume link opens the résumé overlay over it, and the path is
    // then /resume, so remember whether the last page was /bland (same
    // set-state-during-render pattern as lastPage) to stay hidden there too.
    // Exactly /bland (or a page under it), not any path that merely starts
    // with those letters, e.g. a mistyped /blandai 404 keeps the sidebar.
    const isBlandRoute = pathname === "/bland" || pathname.startsWith("/bland/");
    const [cameFromBland, setCameFromBland] = useState(isBlandRoute);
    if (!isResumeRoute && isBlandRoute !== cameFromBland) {
        setCameFromBland(isBlandRoute);
    }
    if (isBlandRoute || (isResumeRoute && cameFromBland)) return null;

    return (
        <>
            {/* Below 900px: identity + current page + native dropdown. */}
            <BottomNavPill hideBottomPill={isOverlayRoute} />

            {/* 900px and up: the sticky sidebar column. */}
            <aside className="sticky top-0 z-40 hidden h-screen w-[260px] shrink-0 flex-col items-start justify-between gap-6 bg-page px-10 pt-11 pb-10 min-[900px]:flex">
                <Link
                    href="/"
                    className="flex flex-col items-start gap-2 whitespace-nowrap"
                >
                    <p className="text-[14px] text-textPrimary">
                        {identity.name}
                    </p>
                    <p className="text-[12px] text-textSecondaryPage">
                        {identity.role}
                    </p>
                </Link>

                <nav className="flex w-full flex-col items-start gap-2">
                    {pageNavLinks.map((link) => (
                        <NavLink
                            key={link.label}
                            href={link.href}
                            active={link.href === current}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <nav className="flex w-full flex-col items-start gap-2">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.label}
                            href={link.href}
                            // On-site links (Resume → /resume) stay in this
                            // tab so the click opens the overlay; external
                            // ones open a new tab.
                            target={
                                link.href.startsWith("/") ? undefined : "_blank"
                            }
                            // scroll={false} for the on-site ones, same fix
                            // and reason as CaseStudyCard.tsx: Next would
                            // otherwise scroll the page behind the fixed
                            // overlay to its bottom (and back on close).
                            scroll={
                                link.href.startsWith("/") ? false : undefined
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
}
