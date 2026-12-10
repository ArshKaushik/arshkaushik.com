import type { ProofCardData } from "../_content/types";
import { mediaKind } from "../_lib/media";
import JdQuote from "./JdQuote";

// One card in a card section: title, description, the visual (image or
// video), then the JD line it answers. Styled in phase 2.
export default function ProofCard({ card }: { card: ProofCardData }) {
    const { visual } = card;
    return (
        <article>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            {visual &&
                (mediaKind(visual.src) === "video" ? (
                    // muted + playsInline: required for autoplay on iOS.
                    <video
                        src={visual.src}
                        aria-label={visual.alt}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                    />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site
                    <img src={visual.src} alt={visual.alt} loading="lazy" decoding="async" />
                ))}
            <JdQuote text={card.jd} />
        </article>
    );
}
