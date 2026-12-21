import { caseStudies } from "@/lib/case-studies";
import CaseStudyCard from "@/components/ui/CaseStudyCard";

export default function CaseStudies() {
    return (
        <section className="flex w-full flex-col items-start gap-4">
            {/* Not shown in the design, but kept for screen readers so the
                headings still go h1 (tagline) → h2 → h3 (each card). */}
            <h2 className="sr-only">Selected work</h2>

            {caseStudies.map((study, index) => (
                <CaseStudyCard
                    key={study.title}
                    slug={study.slug}
                    title={study.title}
                    description={study.subtitle}
                    thumbnail={study.thumbnail}
                    isFirst={index === 0}
                />
            ))}
        </section>
    );
}
