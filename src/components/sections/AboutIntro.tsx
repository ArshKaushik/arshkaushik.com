import { aboutHeading, aboutParagraphs } from "@/lib/about";
import DisplayHeading from "@/components/ui/DisplayHeading";

// Figma 1557:156807. Sits straight on the grey page like the home hero (no
// white box or rails since the 2026 refresh), inset 24px from the column.
export default function AboutIntro() {
    return (
        <section className="flex w-full flex-col items-start gap-9 px-6">
            <div className="flex w-full flex-col gap-5">
                <DisplayHeading>{aboutHeading}</DisplayHeading>

                {/* gap-[1lh]: Figma separates paragraphs with one empty line
                    of the same text; 1lh is exactly one line-height (20px). */}
                <div className="flex w-full flex-col gap-[1lh] text-[14px] leading-[20px] text-textPrimary">
                    {aboutParagraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </div>

            {/* Decorative: the name is already on the page, so alt="" keeps
                screen readers from announcing it twice. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site; next/image's resampler isn't used */}
            <img
                src="/about/signature.svg"
                alt=""
                width={114}
                height={40}
                draggable={false}
                className="block h-auto"
            />
        </section>
    );
}
