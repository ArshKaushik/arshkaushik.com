import type { Metadata } from "next";
import { heroTagline, identity } from "@/lib/content";
import ExperimentsGrid from "@/components/experiments/ExperimentsGrid";
import Footer from "@/components/sections/Footer";

const title = `Experiments | ${identity.name}`;
// No Experiments copy yet, so the site tagline stands in until there is.
const description = heroTagline;
// Same share card as About (see about/page.tsx for why it's named explicitly).
const shareImage = {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: `${identity.name} — ${identity.role}`,
};

export const metadata: Metadata = {
    title,
    description,
    openGraph: {
        title,
        description,
        url: "/experiments",
        images: [shareImage],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [shareImage],
    },
};

// Not PageColumn: this page is the full width beside the sidebar (Figma
// 1138:74980), not the centered 600px column. 900px and up it sits flush
// against the sidebar with a 40px right gutter; below that, 16px each side
// like PageColumn's mobile tier, and pb-44 to clear the bottom nav pill.
// No dashed rails since the 2026 refresh (same as Home and About); each card
// draws its own edge (card-surface, see ExperimentCard.tsx). The footer
// follows the grid at Home's 64px gap (gap-16), or sits at the bottom of the
// window if the grid is ever shorter than it (see Footer.tsx).
export default function ExperimentsPage() {
    return (
        <main
            id="content"
            className="mx-4 flex min-h-screen min-w-0 flex-1 flex-col items-start gap-16 pt-10 pb-44 min-[900px]:mr-10 min-[900px]:ml-0 min-[900px]:pb-10"
        >
            <ExperimentsGrid />
            <Footer />
        </main>
    );
}
