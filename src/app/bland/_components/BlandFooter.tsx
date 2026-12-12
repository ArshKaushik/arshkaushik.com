import Link from "next/link";
import type { FooterData } from "../_content/types";
import Column from "./Column";

// Section 9 (the second Figma "footer" frame): the links 20px apart, then the
// credit line 32px below; 14px grey, 24px top/sides, 40px bottom.
// Named BlandFooter so it isn't mixed up with the portfolio's
// components/sections/Footer.tsx.
//
// The on-site link (Resume) is next/link: it opens the résumé overlay over
// this page, with scroll={false} for the same reason as the Sidebar's (Next
// would otherwise scroll the page behind the overlay). Full https:// links
// (Portfolio, Twitter / X, LinkedIn) open in a new tab; Email is a mailto
// link.
export default function BlandFooter({ footer }: { footer: FooterData }) {
    const linkClass = "transition-colors hover:text-textPrimary";
    return (
        <Column>
            <footer className="flex w-full flex-col items-start gap-8 px-6 pt-6 pb-10 text-[14px] text-textSecondaryPage">
                <nav className="flex flex-wrap items-center gap-5">
                    {footer.links.map((link) =>
                        link.href.startsWith("/") ? (
                            <Link
                                key={link.label}
                                href={link.href}
                                scroll={link.href === "/" ? undefined : false}
                                className={linkClass}
                            >
                                {link.label}
                            </Link>
                        ) : (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith("http") ? "_blank" : undefined}
                                rel={
                                    link.href.startsWith("http")
                                        ? "noopener noreferrer"
                                        : undefined
                                }
                                className={linkClass}
                            >
                                {link.label}
                            </a>
                        ),
                    )}
                </nav>
                <p>{footer.credit}</p>
            </footer>
        </Column>
    );
}
