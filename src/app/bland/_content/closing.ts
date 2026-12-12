import { navLinks } from "@/lib/content";
import type { ClosingData, FooterData } from "./types";

// Sections 8 and 9 (the two Figma "footer" frames). Copy verbatim from Figma.

export const closing: ClosingData = {
    statement: {
        lead: "That brings us to the end of your job description.",
        muted: "And hopefully, the beginning of another conversation.",
    },
    followUp: "I'd love to pick up where we left off in 2024.",
};

// LinkedIn and Email reuse the portfolio's own URLs (lib/content.ts) so they
// can't drift apart; this file only reads from there, nothing points back.
const portfolioHref = (label: string) =>
    navLinks.find((link) => link.label === label)?.href ?? "/";

export const footer: FooterData = {
    links: [
        // The full live URL, not "/": it opens in a new tab (see
        // BlandFooter), so this pitch stays open beside the portfolio, which
        // has no link back here on purpose. The UTM tags mark these visits
        // as coming from this page in analytics.
        {
            label: "Portfolio",
            href: "https://arshkaushik.com/?utm_source=blandPitch&utm_medium=browser",
        },
        { label: "Resume", href: "/resume" },
        // Not in the Figma frame: added after Resume to match the portfolio's
        // sidebar.
        { label: "Twitter / X", href: portfolioHref("Twitter / X") },
        { label: "LinkedIn", href: portfolioHref("LinkedIn") },
        { label: "Email", href: portfolioHref("Email") },
    ],
    credit: "Designed & developed on 11th Dec 2026 in NYC.",
};
