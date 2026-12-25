import { ImageResponse } from "next/og";
import { caseStudies } from "@/lib/case-studies";
import { identity } from "@/lib/content";
import { loadOgFonts, ogFontOptions } from "@/lib/og-fonts";

export const alt = `Case study — ${identity.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
    return caseStudies.map((study) => ({ slug: study.slug }));
}

export default async function OpenGraphImage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const study = caseStudies.find((c) => c.slug === slug);
    const fonts = await loadOgFonts();
    // Same layout as the home share image (src/app/opengraph-image.png, the
    // 2026 design): grey page, no rails or box, everything left-aligned at
    // 168px. Name at the top, the title in the serif in the middle, the
    // subtitle at the bottom, both small lines in the grey secondary text.
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "64px 168px",
                    backgroundColor: "#f4f4f4",
                    fontFamily: fonts.sans ? "Geist" : undefined,
                }}
            >
                <div style={{ display: "flex", fontSize: 22, lineHeight: 1.3, color: "#6f6f6f" }}>
                    {`${identity.name} · Case study`}
                </div>
                <div
                    style={{
                        display: "flex",
                        fontSize: 80,
                        lineHeight: 1.3,
                        color: "#000000",
                        fontFamily: fonts.serif ? "Instrument Serif" : undefined,
                    }}
                >
                    {study?.title ?? "Selected work"}
                </div>
                <div style={{ display: "flex", fontSize: 22, lineHeight: 1.3, color: "#6f6f6f" }}>
                    {study?.subtitle ?? "arshkaushik.com"}
                </div>
            </div>
        ),
        { ...size, fonts: ogFontOptions(fonts) },
    );
}
