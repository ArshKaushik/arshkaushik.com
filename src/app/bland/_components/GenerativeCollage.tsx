import type { Collage } from "../_content/types";
import Enlargeable from "./Enlargeable";
import PausedLoopVideo from "./PausedLoopVideo";

// The Generative work card's visual (Figma "generative-work-1", 752×449): the
// terminal recording across the top, with three generated images pinned at
// its bottom-right corner, tilted, with a white border and a soft shadow.
// They run past the slot's edge on purpose; the slot clips them, as in Figma.
//
// Every position and size is Figma's px value converted to cqw (1cqw = 1% of
// the slot's width; the wrapper is a size container, Tailwind's @container).
// So at 752px wide it's exactly Figma, and on a narrower phone card the
// whole arrangement shrinks together instead of the photos drifting off.
// The border and shadow stay in px, as in Figma.
//
// Clicking opens more than a bigger copy (the video, then all the generated
// images), so this card uses the regular hand pointer rather than the
// magnifier the other cards use. On hover (or keyboard focus) the pinned
// photos slide 6px up and left and ease their tilt toward straight, each by
// a different amount, like a loose stack being picked up: a hint that
// there's more to see. They start 30ms apart, back to front, so the stack
// ripples instead of moving as one block.

// Figma px → cqw of the 752px-wide slot.
const cq = (px: number) => `${((px / 752) * 100).toFixed(4)}cqw`;

// Each pinned photo's box (the photo with its white border, before tilting):
// left / top / width / height in Figma px, its tilt, its tilt on hover, and
// how long it waits before moving (the stagger). Same order as `pins` in the
// content: gw-04, gw-01, gw-07 (later ones sit on top).
const pinBoxes = [
    { left: 637.174, top: 354.2375, width: 122.22, height: 68.785, rotate: 4.55, hoverRotate: 2, delay: 0 },
    { left: 580.9455, top: 386.397, width: 122.022, height: 81.348, rotate: -6.9, hoverRotate: -3, delay: 30 },
    { left: 670.359, top: 409.1375, width: 122.22, height: 68.785, rotate: 7.33, hoverRotate: 4, delay: 60 },
];

export default function GenerativeCollage({
    collage,
    label,
}: {
    collage: Collage;
    label: string;
}) {
    return (
        <Enlargeable
            label={label}
            cursor="pointer"
            items={[
                { kind: "video", ...collage.video, alt: "" },
                ...collage.gallery.map((image) => ({
                    kind: "image" as const,
                    src: image.src,
                    alt: image.alt,
                })),
            ]}
        >
            <div className="@container absolute inset-0">
                {/* The recording: full width, 350px tall, 20px from the top.
                    It pauses 1.5s on its last frame between runs. */}
                <PausedLoopVideo
                    src={collage.video.src}
                    fallbackSrc={collage.video.fallbackSrc}
                    preload="metadata"
                    className="absolute left-0 w-full object-cover"
                    style={{ top: cq(20), height: cq(350) }}
                />
                {collage.pins.map((src, i) => {
                    const box = pinBoxes[i];
                    return (
                        // Rotates around its own centre, like Figma. The slide
                        // uses `translate` and the tilt `rotate`, separate
                        // properties, so they animate together without
                        // clashing. The two tilts come in as CSS variables
                        // (--tilt, --tilt-hover) because hover can't be set
                        // in an inline style; the classes pick between them.
                        // The delay applies both ways, so they also settle
                        // back in the same back-to-front order.
                        <div
                            key={src}
                            className="absolute rounded-[2px] border-2 border-white shadow-[-4px_4px_12px_1px_#3333331f] transition-transform duration-[520ms] ease-spring-gentle [rotate:var(--tilt)] group-hover:-translate-x-1.5 group-hover:-translate-y-1.5 group-hover:[rotate:var(--tilt-hover)] group-focus-visible:-translate-x-1.5 group-focus-visible:-translate-y-1.5 group-focus-visible:[rotate:var(--tilt-hover)]"
                            style={
                                {
                                    left: cq(box.left),
                                    top: cq(box.top),
                                    width: cq(box.width),
                                    height: cq(box.height),
                                    "--tilt": `${box.rotate}deg`,
                                    "--tilt-hover": `${box.hoverRotate}deg`,
                                    transitionDelay: `${box.delay}ms`,
                                } as React.CSSProperties
                            }
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site */}
                            <img
                                src={src}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 size-full rounded-[2px] object-cover"
                            />
                        </div>
                    );
                })}
            </div>
        </Enlargeable>
    );
}
