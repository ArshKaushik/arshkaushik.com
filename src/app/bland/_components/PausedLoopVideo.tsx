"use client";

import { useEffect, useRef } from "react";

// A muted, autoplaying video that loops with a pause between runs: when it
// ends, it holds its last frame for PAUSE_MS, then starts again from the
// beginning. A plain `loop` restarts instantly, which makes a short clip
// feel restless.
//
// Muted + playsInline: required for autoplay on iOS.

const PAUSE_MS = 1500;

export default function PausedLoopVideo(
    props: Omit<
        React.VideoHTMLAttributes<HTMLVideoElement>,
        "autoPlay" | "muted" | "loop" | "playsInline" | "onEnded"
    >,
) {
    const ref = useRef<HTMLVideoElement>(null);
    const timerRef = useRef<number | undefined>(undefined);

    // Don't restart a video that's no longer on the page.
    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    return (
        <video
            ref={ref}
            {...props}
            autoPlay
            muted
            playsInline
            onEnded={() => {
                timerRef.current = window.setTimeout(() => {
                    const video = ref.current;
                    if (!video) return;
                    video.currentTime = 0;
                    // play() can be refused (e.g. power saving); the video
                    // then just stays on its last frame.
                    video.play().catch(() => {});
                }, PAUSE_MS);
            }}
        />
    );
}
