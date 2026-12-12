"use client";

import { useCallback, useEffect, useRef } from "react";

// A muted, autoplaying video that loops with a pause between runs: when it
// ends, it holds its last frame for PAUSE_MS, then starts again from the
// beginning. A plain `loop` restarts instantly, which makes a short clip
// feel restless.
//
// Muted + playsInline: required for autoplay on iOS.
//
// It starts itself (play() once it's on screen) rather than with the
// autoPlay attribute, so the first play gets the same safety net as every
// replay. Browsers don't always let a video play: phones can refuse play()
// (Low Power Mode) or stall after the jump back to the start. Left alone,
// the video would then sit on its first frame, which for the terminal clip
// is blank. So:
// - a play that's refused, or has data but hasn't moved after STALL_MS,
//   shows the last frame instead (the finished clip, never a blank), and is
//   retried the next time the video comes back into view or the tab is
//   reopened;
// - off screen or in a background tab it pauses (no decoding nobody sees,
//   which saves battery) and restarts from the beginning on its return.

const PAUSE_MS = 1500;
const STALL_MS = 2500;

// The type a <source> announces, from the file extension, so the browser can
// skip a format it can't play without downloading it.
const videoType = (src: string) =>
    src.endsWith(".webm") ? "video/webm" : "video/mp4";

export default function PausedLoopVideo({
    src,
    fallbackSrc,
    ...props
}: Omit<
    React.VideoHTMLAttributes<HTMLVideoElement>,
    "src" | "autoPlay" | "muted" | "loop" | "playsInline" | "onEnded"
> & {
    src: string;
    // A second format, tried only if the browser can't play `src`.
    fallbackSrc?: string;
}) {
    const ref = useRef<HTMLVideoElement>(null);
    // The 1.5s pause between runs.
    const pauseTimerRef = useRef<number | undefined>(undefined);
    // Checks that a restart actually got going.
    const stallTimerRef = useRef<number | undefined>(undefined);
    // Whether the video is on screen (at least partly) in a visible tab.
    // False until the first visibility check says otherwise.
    const visibleRef = useRef(false);
    // A play is owed: the first one, or one that was skipped (off screen) or
    // failed. While it's owed, the video is stopped (holding a frame).
    const pendingRef = useRef(true);

    // Show the clip's last frame and owe a restart for later. Without a
    // known length yet (no metadata), the jump happens in onLoadedMetadata.
    const holdLastFrame = useCallback(() => {
        const video = ref.current;
        pendingRef.current = true;
        if (video && Number.isFinite(video.duration)) {
            video.pause();
            video.currentTime = video.duration;
        }
    }, []);

    const restart = useCallback(() => {
        const video = ref.current;
        if (!video) return;
        window.clearTimeout(pauseTimerRef.current);
        window.clearTimeout(stallTimerRef.current);
        if (!visibleRef.current) {
            pendingRef.current = true;
            return;
        }
        pendingRef.current = false;
        video.currentTime = 0;
        video.play().catch(holdLastFrame);
        // play() can also "succeed" and then never move. If the clip is
        // still at the start after STALL_MS although it has enough data to
        // play (readyState 3+), treat it as failed. Still downloading (a
        // slow connection): check again later instead of giving up.
        const checkStall = () => {
            if (video.currentTime >= 0.1) return;
            if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
                stallTimerRef.current = window.setTimeout(checkStall, STALL_MS);
            } else {
                holdLastFrame();
            }
        };
        stallTimerRef.current = window.setTimeout(checkStall, STALL_MS);
    }, [holdLastFrame]);

    // Pause off screen / in a background tab; restart when it's back.
    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        let onScreen = false;
        const update = () => {
            const visible = onScreen && !document.hidden;
            if (visible === visibleRef.current) return;
            visibleRef.current = visible;
            if (visible) {
                if (pendingRef.current) restart();
            } else {
                window.clearTimeout(pauseTimerRef.current);
                window.clearTimeout(stallTimerRef.current);
                video.pause();
                pendingRef.current = true;
            }
        };
        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            update();
        });
        observer.observe(video);
        document.addEventListener("visibilitychange", update);
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", update);
            window.clearTimeout(pauseTimerRef.current);
            window.clearTimeout(stallTimerRef.current);
        };
    }, [restart]);

    return (
        <video
            ref={ref}
            {...props}
            muted
            playsInline
            // Moving again: the stall check has done its job.
            onTimeUpdate={(e) => {
                if (e.currentTarget.currentTime >= 0.1) {
                    window.clearTimeout(stallTimerRef.current);
                }
                props.onTimeUpdate?.(e);
            }}
            // A failed play that came before the length was known: now it
            // is, show the last frame.
            onLoadedMetadata={(e) => {
                const video = e.currentTarget;
                if (pendingRef.current && video.paused) {
                    video.currentTime = video.duration;
                }
                props.onLoadedMetadata?.(e);
            }}
            onEnded={() => {
                // Ignore the "ended" that some browsers fire when
                // holdLastFrame jumps to the end: that video is holding and
                // waits to come back into view, rather than retrying (and
                // flashing the blank first frame) every 1.5s.
                if (pendingRef.current) return;
                pauseTimerRef.current = window.setTimeout(restart, PAUSE_MS);
            }}
            // One file: plain src. With a fallback: <source>s in order, and
            // the browser plays the first one it supports.
            src={fallbackSrc ? undefined : src}
        >
            {fallbackSrc && (
                <>
                    <source src={src} type={videoType(src)} />
                    <source src={fallbackSrc} type={videoType(fallbackSrc)} />
                </>
            )}
        </video>
    );
}
