import type { CaseStudy } from "@/lib/case-studies";
import Overlay from "@/components/layout/Overlay";
import CaseStudyDetail from "./CaseStudyDetail";

// A case study inside the shared overlay (components/layout/Overlay.tsx owns
// the modal behaviour and documents both callers). The case study is the only
// card with the sand reveal, hence particleReveal.
export default function CaseStudyOverlay({
    study,
    closeHref,
}: {
    study: CaseStudy;
    closeHref?: string;
}) {
    return (
        <Overlay label={study.title} closeHref={closeHref} particleReveal>
            <CaseStudyDetail study={study} />
        </Overlay>
    );
}
