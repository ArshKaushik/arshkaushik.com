import type { WhyBlandData } from "../_content/types";
import Column from "./Column";
import SectionHeader from "./SectionHeader";

// Section 7 (Figma "why-bland"): header, then titled groups 24px apart. Each
// group is a 16px black heading and 14px grey paragraphs, 8px apart.
export default function WhyBland({ section }: { section: WhyBlandData }) {
    return (
        <Column>
            <section className="flex w-full flex-col items-start pb-6">
                <SectionHeader title={section.title} subtitle={section.subtitle} />
                <div className="flex w-full flex-col items-start gap-6 px-6">
                    {section.groups.map((group) => (
                        <div
                            key={group.heading}
                            className="flex w-full flex-col items-start gap-2"
                        >
                            <h3 className="text-[16px] text-textPrimary">
                                {group.heading}
                            </h3>
                            {group.paragraphs.map((paragraph) => (
                                <p
                                    key={paragraph}
                                    className="text-[14px] leading-[20px] text-textSecondaryPage"
                                >
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    ))}
                </div>
            </section>
        </Column>
    );
}
