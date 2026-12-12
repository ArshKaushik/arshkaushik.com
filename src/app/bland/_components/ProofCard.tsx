import type { Collage, ProofCardData, Visual } from "../_content/types";
import { mediaKind } from "../_lib/media";
import CardImage from "./CardImage";
import GenerativeCollage from "./GenerativeCollage";
import JdQuote from "./JdQuote";

// One card in a card section (Figma "card"): 800×640, white, #eee border,
// 12px radius, 24px padding and gaps. Title + description, then the visual
// slot filling the leftover height, then the JD line it answers. The text
// blocks stop at 552px like Figma; the visual uses the full inner width.
//
// Below 640px the card narrows to the screen (minus room to peek at the next
// one) and drops the fixed height; the visual then keeps Figma's 752×432
// proportion instead of filling the leftover space. Cards in a row share the
// tallest one's height (see CardSection); mt-auto on the JD line keeps it at
// the bottom, so the extra space sits above it.
// The card's width, exported because CardSection needs it to work out how far
// a row may scroll (see there).
export const cardWidth = "min(800px, calc(100vw - 80px))";

export default function ProofCard({ card }: { card: ProofCardData }) {
    const { visual } = card;
    // The Generative work card's own layout, if this is it.
    let collage: Collage | null = null;
    // Otherwise always a list: one entry for a still image or video, several
    // for a frame-by-frame loop.
    let frames: Visual[] = [];
    if (Array.isArray(visual)) frames = visual;
    else if (visual && "kind" in visual) collage = visual;
    else if (visual) frames = [visual];
    return (
        // The #eee border is an inset ring, not a CSS border: Figma draws it
        // inside the card without taking space, so the visual stays 752px
        // wide (a real 1px border would shrink it to 750).
        // snap-start + snap-always: each card stops at the row's left edge,
        // and a fast swipe still stops at the next card instead of flying
        // past several (scroll-snap-stop: always).
        <article
            style={{ width: cardWidth }}
            className="flex shrink-0 snap-start snap-always flex-col items-start gap-6 rounded-[12px] bg-surface p-6 ring-1 ring-[#eee] ring-inset min-[640px]:h-[640px]"
        >
            <div className="flex w-full max-w-[552px] flex-col items-start gap-2">
                <h3 className="text-[24px] text-textPrimary">{card.title}</h3>
                <p className="text-[14px] leading-[20px] text-textSecondarySurface">
                    {card.description}
                </p>
            </div>

            {/* Empty #fafafa slot until the card gets a visual. */}
            <div className="relative aspect-[752/432] w-full overflow-hidden rounded-[8px] bg-[#fafafa] min-[640px]:aspect-auto min-[640px]:min-h-px min-[640px]:flex-1">
                {collage && (
                    <GenerativeCollage collage={collage} label={card.title} />
                )}
                {frames.length > 0 &&
                    (mediaKind(frames[0].src) === "video" ? (
                        // muted + playsInline: required for autoplay on iOS.
                        <video
                            src={frames[0].src}
                            aria-label={frames[0].alt}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="absolute inset-0 size-full object-cover"
                        />
                    ) : (
                        // 1x/2x picked by screen, click to enlarge (3x);
                        // several frames play as a loop.
                        <CardImage frames={frames} label={card.title} />
                    ))}
            </div>

            <JdQuote text={card.jd} className="mt-auto w-full max-w-[552px]" />
        </article>
    );
}
