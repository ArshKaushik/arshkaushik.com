import Overlay from "@/components/layout/Overlay";
import Resume from "./Resume";

// The résumé inside the shared overlay (components/layout/Overlay.tsx owns the
// modal behaviour, including the full-screen page + Back pill below 900px).
// No particleReveal (the sand effect is archived; see CaseStudyOverlay.tsx).
export default function ResumeOverlay({ closeHref }: { closeHref?: string }) {
    return (
        <Overlay label="Résumé" closeHref={closeHref}>
            <Resume />
        </Overlay>
    );
}
