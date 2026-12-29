"use client";

import { useEffect, useRef } from "react";

// A "video" add-on. Muted, inline and autoplaying, so browsers let it play on
// its own; they also pause it while it's off screen. The poster shows until
// it plays, and stays if autoplay is blocked (iPhone Low Power Mode). It
// plays for everyone, reduced-motion included.
//
// Looping: with no loopDelayMs, the browser's own `loop` restarts it
// instantly. With loopDelayMs, it holds on its last frame for that long
// after each play-through, then starts again from the beginning. `loop`
// can't wait, so that version listens for the end and restarts it itself.
//
// Off screen: browsers only pause the videos THEY autoplayed. Once this code
// calls play() to restart one, the browser leaves it running even when it's
// scrolled away. So the delayed version also watches whether the video is on
// screen: it pauses on the way out, resumes on the way back, and a restart
// that comes due off screen waits until the video is back in view.
export default function AddonVideo({
    src,
    poster,
    alt,
    loopDelayMs = 0,
    priority = false,
    className,
}: {
    src: string;
    poster: string;
    alt: string;
    loopDelayMs?: number;
    // On screen as the page opens (see AddonAsset): download the video
    // straight away instead of only its first details.
    priority?: boolean;
    className?: string;
}) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video || loopDelayMs <= 0) return;

        let onScreen = false;
        let waiting = false; // in the pause between two play-throughs
        let restartDue = false; // the pause ended while off screen
        let timer: number | undefined;

        // play() can be refused (e.g. Low Power Mode); the frame on screen
        // then simply stays, as the poster would.
        const play = () => video.play().catch(() => {});
        const restart = () => {
            video.currentTime = 0;
            play();
        };

        const restartLater = () => {
            waiting = true;
            timer = window.setTimeout(() => {
                waiting = false;
                if (onScreen) restart();
                else restartDue = true;
            }, loopDelayMs);
        };

        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            if (!onScreen) {
                video.pause();
            } else if (restartDue) {
                restartDue = false;
                restart();
            } else if (!waiting && video.paused && !video.ended) {
                play();
            }
        });
        observer.observe(video);

        video.addEventListener("ended", restartLater);
        return () => {
            observer.disconnect();
            video.removeEventListener("ended", restartLater);
            window.clearTimeout(timer);
        };
    }, [loopDelayMs]);

    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            aria-label={alt}
            autoPlay
            muted
            loop={loopDelayMs <= 0}
            playsInline
            preload={priority ? "auto" : "metadata"}
            className={className}
        />
    );
}
