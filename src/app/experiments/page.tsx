import type { Metadata } from "next";
import { heroTagline, identity } from "@/lib/content";
import ExperimentsGrid from "@/components/experiments/ExperimentsGrid";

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
// The rails are an after: layer, as in PageColumn, so the cards' white
// backgrounds can't cover them.
export default function ExperimentsPage() {
    return (
        <main
            id="content"
            className="relative mx-4 flex min-h-screen min-w-0 flex-1 flex-col items-start pt-10 pb-44 after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:dashed after:dash-x min-[900px]:mr-10 min-[900px]:ml-0 min-[900px]:pb-10"
        >
            <ExperimentsGrid />
        </main>
    );
}
