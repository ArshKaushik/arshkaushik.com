import type { Metadata } from "next";
import { identity } from "@/lib/content";
import { resumeHeader } from "@/lib/resume";
import HomeContent from "@/components/sections/HomeContent";
import ResumeOverlay from "@/components/resume/ResumeOverlay";

// The STANDALONE résumé page: a direct load / refresh / shared link to
// /resume. Same arrangement as work/[slug]/page.tsx: the home page dimmed
// behind the overlay, with closeHref="/" because there's no in-app history to
// go back through. The og:image is inherited from app/opengraph-image.png.

const title = `Résumé — ${identity.name}`;
const description = `${identity.name}, ${resumeHeader.tagline}, ${resumeHeader.location}.`;

export const metadata: Metadata = {
    title,
    description,
    openGraph: {
        title,
        description,
        url: "/resume",
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
    },
};

export default function ResumePage() {
    return (
        <>
            <HomeContent />
            <ResumeOverlay closeHref="/" />
        </>
    );
}
