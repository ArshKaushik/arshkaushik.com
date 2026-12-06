import type { CaseStudy } from "@/lib/case-studies";
import Overlay from "@/components/layout/Overlay";
import CaseStudyDetail from "./CaseStudyDetail";

// A case study inside the shared overlay (components/layout/Overlay.tsx owns
// the modal behaviour and documents both callers).
//
// The sand reveal is switched OFF: it looked good but slowed down reading for
// visitors skimming in a hurry. The effect itself is kept (archived) in
// components/effects/particleScroll/ and still wired through Overlay's
// `particleReveal` prop, so adding `particleReveal` here turns it back on.
export default function CaseStudyOverlay({
    study,
    closeHref,
}: {
    study: CaseStudy;
    closeHref?: string;
}) {
    return (
        <Overlay label={study.title} closeHref={closeHref}>
            <CaseStudyDetail study={study} />
        </Overlay>
    );
}
