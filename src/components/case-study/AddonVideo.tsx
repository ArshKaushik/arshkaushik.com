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
// that comes due off screen waits until the video is back in view. Leaving
// the tab or app counts as off screen too.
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

        // Seen = scrolled into view AND the page itself is showing (not
        // another tab, a minimised window, or covered by another app).
        const seen = () => onScreen && !document.hidden;

        const restartLater = () => {
            waiting = true;
            timer = window.setTimeout(() => {
                waiting = false;
                if (seen()) restart();
                else restartDue = true;
            }, loopDelayMs);
        };

        // Runs whenever either half of seen() changes.
        const update = () => {
            if (!seen()) {
                video.pause();
            } else if (restartDue) {
                restartDue = false;
                restart();
            } else if (!waiting && video.paused && !video.ended) {
                play();
            }
        };

        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            update();
        });
        observer.observe(video);

        // Safari pauses videos while the page is out of sight and, like the
        // off-screen case above, only resumes the ones it autoplayed itself,
        // so a restarted video stayed frozen on return. Chrome resumes them
        // all, which is why only Safari showed it.
        document.addEventListener("visibilitychange", update);
        // Coming back with Back from another site can restore this page as
        // it was, video paused; check again then too.
        window.addEventListener("pageshow", update);
        video.addEventListener("ended", restartLater);
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", update);
            window.removeEventListener("pageshow", update);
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
