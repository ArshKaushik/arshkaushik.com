import Overlay from "@/components/layout/Overlay";
import Resume from "./Resume";

// The résumé inside the shared overlay (components/layout/Overlay.tsx owns the
// modal behaviour, including the full-screen page + Back pill below 900px).
// particleReveal is ON here, unlike the case study: the sand reveal slowed
// down skimming a long case study, but the résumé is short, so it's gone after
// a little scrolling. Kept to see how real visitors respond; remove the prop
// if it turns out to get in the way.
export default function ResumeOverlay({ closeHref }: { closeHref?: string }) {
    return (
        <Overlay label="Résumé" closeHref={closeHref} particleReveal>
            <Resume />
        </Overlay>
    );
}
