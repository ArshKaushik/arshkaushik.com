"use client";

import { useEffect, useState } from "react";
import type { Visual } from "../_content/types";
import Enlargeable from "./Enlargeable";

// A card's image, clickable to enlarge when every frame has a 3x file.
// Given several frames instead of one, it plays them in order like a GIF:
// a hard cut to the next frame every FRAME_MS, back to the first after the
// last. Enlarged, those frames are listed one under another instead, so each
// can be seen in full (see Enlargeable.tsx).
//
// In the card: src (1x) and src2x go into srcSet with "1x" / "2x" labels, so
// the browser downloads the one that matches the screen. A retina screen gets
// the 2x file and maps it 1:1 onto its pixels, with no resizing blur.
//
// Enlarged: the 3x files, fetched only on click. Until each arrives, its 2x
// file shows underneath (usually already cached from the card), so the view
// is never empty; the 3x one fades in on top once loaded.

// How long each frame of a multi-frame visual stays up.
const FRAME_MS = 1500;

export default function CardImage({
    frames,
    label,
}: {
    // One entry for a still image; several to play them as a loop.
    frames: Visual[];
    // The card title, for the enlarged view's and the click target's names.
    label: string;
}) {
    // The frame on screen in the card.
    const [index, setIndex] = useState(0);

    // Advance the frame every FRAME_MS, wrapping to the first after the last.
    // It plays for everyone, reduced-motion settings included: the frames are
    // content to show, cut between, not an animation.
    useEffect(() => {
        if (frames.length < 2) return;
        const id = window.setInterval(
            () => setIndex((i) => (i + 1) % frames.length),
            FRAME_MS,
        );
        return () => window.clearInterval(id);
    }, [frames.length]);

    // Every frame is in the page at once, stacked, with only the current one
    // showing. That way they all download up front (when the card nears the
    // screen) and each switch is instant, with no blank moment while the next
    // file loads. Hidden ones use opacity-0, not display:none, because the
    // browser never lazy-loads an image that isn't displayed.
    const image = frames.map((frame, i) => (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site
        <img
            key={frame.src}
            src={frame.src}
            srcSet={frame.src2x ? `${frame.src} 1x, ${frame.src2x} 2x` : undefined}
            alt={i === index ? frame.alt : ""}
            aria-hidden={i === index ? undefined : true}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 size-full object-cover ${
                i === index ? "opacity-100" : "opacity-0"
            }`}
        />
    ));

    // No 3x files: just the image(s), nothing to enlarge to.
    if (!frames.every((frame) => frame.src3x)) return image;

    return (
        <Enlargeable
            label={label}
            items={frames.map((frame) => ({
                kind: "image",
                src: frame.src2x ?? frame.src,
                hiSrc: frame.src3x,
                alt: frame.alt,
            }))}
        >
            {image}
        </Enlargeable>
    );
}
