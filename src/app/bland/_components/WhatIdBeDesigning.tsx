import type { WhatIdBeDesigningData } from "../_content/types";
import Column from "./Column";
import SectionHeader from "./SectionHeader";
import JdQuote from "./JdQuote";

// Section 3 (Figma "what-id-be-designing"): header, two 14px paragraphs and
// a JdQuote, 24px side padding, no cards.
export default function WhatIdBeDesigning({
    section,
}: {
    section: WhatIdBeDesigningData;
}) {
    return (
        <Column>
            <section className="flex w-full flex-col items-start pb-6">
                <SectionHeader title={section.title} subtitle={section.subtitle} />
                <div className="flex w-full flex-col items-start gap-6 px-6">
                    <div className="flex w-full flex-col items-start gap-4 text-[14px] leading-[20px] text-textPrimary">
                        {section.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                    <JdQuote text={section.jd} className="w-full" />
                </div>
            </section>
        </Column>
    );
}
