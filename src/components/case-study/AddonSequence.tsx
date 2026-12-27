"use client";

import { useEffect, useState } from "react";

// A "sequence" add-on: several images in the same spot, played in order like
// a GIF. A hard cut to the next frame every frameMs, back to the first after
// the last. Copied from /bland's CardImage (that route keeps its own copy),
// minus its 1x/2x/3x srcSet (this site uses one 4x file) and its
// click-to-enlarge.

// How long each frame stays up when the add-on doesn't set frameMs.
const FRAME_MS = 3000;

export default function AddonSequence({
    frames,
    frameMs = FRAME_MS,
    alt,
    priority = false,
}: {
    frames: string[];
    frameMs?: number;
    alt: string;
    priority?: boolean;
}) {
    // The frame on screen.
    const [index, setIndex] = useState(0);

    // Advance the frame every frameMs, wrapping to the first after the last.
    // It plays for everyone, reduced-motion settings included: the frames are
    // content to show, cut between, not an animation.
    useEffect(() => {
        if (frames.length < 2) return;
        const id = window.setInterval(
            () => setIndex((i) => (i + 1) % frames.length),
            frameMs,
        );
        return () => window.clearInterval(id);
    }, [frames.length, frameMs]);

    // Every frame is in the page at once, stacked, with only the current one
    // showing. That way they all download up front (when the add-on nears the
    // screen) and each switch is instant, with no blank moment while the next
    // file loads. Hidden ones use opacity-0, not display:none, because the
    // browser never lazy-loads an image that isn't displayed. Only the visible
    // frame carries the description; the rest are hidden from screen readers.
    //
    // priority (an add-on on screen at load, see AddonAsset): every frame
    // loads straight away instead of lazily, the first at high priority and
    // the rest at low, so frame 1 isn't slowed down by frames that only need
    // to be ready by the first switch.
    //
    // Keyed by position, not file path: the list never reorders, and the same
    // image can then appear twice in one sequence (e.g. to hold a screen).
    return frames.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site
        <img
            key={i}
            src={src}
            alt={i === index ? alt : ""}
            aria-hidden={i === index ? undefined : true}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? (i === 0 ? "high" : "low") : undefined}
            decoding="async"
            draggable={false}
            className={`absolute inset-0 size-full object-cover ${
                i === index ? "opacity-100" : "opacity-0"
            }`}
        />
    ));
}
