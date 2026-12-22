import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/case-studies";
import { identity } from "@/lib/content";
import PageColumn from "@/components/layout/PageColumn";
import BackNav from "@/components/layout/BackNav";
import CaseStudyDetail from "@/components/case-study/CaseStudyDetail";
import Footer from "@/components/sections/Footer";
import JsonLd from "@/components/JsonLd";
import { caseStudySchema } from "@/lib/structured-data";

// A case study page (Figma 1573:159322): the same 600px column as Home and
// About, with the study and the footer. It used to open as a modal over the
// home page; that overlay is gone, and every visit to /work/[slug] (a card
// click, a refresh, a shared link) gets this page.

export function generateStaticParams() {
    return caseStudies.map((study) => ({ slug: study.slug }));
}

// Per-page <title>/<meta description> for shared links & SEO, plus Open
// Graph / Twitter card data so a pasted link unfurls with a real preview.
// The og:image itself comes from the sibling opengraph-image.tsx file
// convention — Next wires it up automatically, no `images` field needed.
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const study = caseStudies.find((c) => c.slug === slug);
    if (!study) return {};
    const title = `${study.title} — ${identity.name}`;
    return {
        title,
        description: study.subtitle,
        openGraph: {
            title,
            description: study.subtitle,
            url: `/work/${study.slug}`,
            type: "article",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: study.subtitle,
        },
    };
}

export default async function CaseStudyPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const study = caseStudies.find((c) => c.slug === slug);
    if (!study) notFound();
    return (
        <>
            <PageColumn>
                <CaseStudyDetail study={study} />
                <Footer />
            </PageColumn>
            {/* Below 900px: the "Back" pill to Home, in place of the bottom
                nav pill (Sidebar hides that one on /work/*). */}
            <BackNav href="/" />
            {/* This study as a schema.org CreativeWork, for crawlers and AI
                fetchers. */}
            <JsonLd data={caseStudySchema(study)} />
        </>
    );
}
