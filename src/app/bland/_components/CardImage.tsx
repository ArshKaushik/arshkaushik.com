"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Visual } from "../_content/types";

// A card's image, plus the click-to-enlarge view when the visual has a 3x file.
//
// In the card: src (1x) and src2x go into srcSet with "1x" / "2x" labels, so
// the browser downloads the one that matches the screen. A retina screen gets
// the 2x file and maps it 1:1 onto its pixels, with no resizing blur.
//
// Enlarged: the 3x file, fetched only on click. Until it arrives, the 2x file
// shows underneath (usually already cached from the card), so the view is
// never empty; the 3x one fades in on top once loaded.

// The open/close transition length, the same 520ms the portfolio's overlay
// uses (components/layout/Overlay.tsx).
const DURATION = 520;

export default function CardImage({
    visual,
    label,
}: {
    visual: Visual;
    // The card title: the enlarged view's accessible name and the click
    // target's ("Enlarge: …"), since the images themselves have empty alt.
    label: string;
}) {
    const [enlarged, setEnlarged] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const returnFocusRef = useRef(false);

    const onClosed = useCallback(() => {
        returnFocusRef.current = true;
        setEnlarged(false);
    }, []);

    // After closing, hand keyboard focus back to the image that opened it,
    // so Tab continues from the card instead of the top of the page.
    // It waits for this effect, not onClosed, because the page is still inert
    // until the enlarged view's cleanup runs, and the browser ignores focus on
    // inert elements. React runs that cleanup before this effect.
    // preventScroll: focusing must not nudge the card row.
    useEffect(() => {
        if (!enlarged && returnFocusRef.current) {
            returnFocusRef.current = false;
            triggerRef.current?.focus({ preventScroll: true });
        }
    }, [enlarged]);

    const image = (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site
        <img
            src={visual.src}
            srcSet={
                visual.src2x
                    ? `${visual.src} 1x, ${visual.src2x} 2x`
                    : undefined
            }
            alt={visual.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
        />
    );

    // No 3x file: just the image, nothing to enlarge to.
    if (!visual.src3x) return image;

    return (
        <>
            {/* The slot clips its contents (overflow-hidden), so the browser's
                focus outline is pulled 2px inside the edge to stay visible. */}
            <button
                ref={triggerRef}
                type="button"
                aria-label={`Enlarge: ${label}`}
                onClick={() => setEnlarged(true)}
                className="absolute inset-0 size-full cursor-zoom-in focus-visible:outline-offset-[-2px]"
            >
                {image}
            </button>
            {/* createPortal renders the enlarged view as a direct child of
                <body> instead of inside the card. Inside the card it would be
                trapped by the row's horizontal scroll container (and the
                slot's overflow-hidden), which clip anything that leaves them. */}
            {enlarged &&
                createPortal(
                    <Enlarged
                        visual={visual}
                        label={label}
                        onClosed={onClosed}
                    />,
                    document.body,
                )}
        </>
    );
}

// The enlarged view. Mounted on click, unmounted after its exit transition.
// Its modal behaviour follows the portfolio's Overlay (focus, inert page,
// scroll lock, Esc), minus the routing: nothing here changes the URL.
function Enlarged({
    visual,
    label,
    onClosed,
}: {
    visual: Visual;
    label: string;
    onClosed: () => void;
}) {
    // `open` drives the transition; it flips true one frame after mounting.
    const [open, setOpen] = useState(false);
    // True once the 3x file has loaded, so it can fade in over the 2x one.
    const [sharp, setSharp] = useState(false);
    const closingRef = useRef(false);
    const dialogRef = useRef<HTMLDivElement>(null);

    // Focus moves into the view, so Esc and screen readers start here.
    useEffect(() => {
        dialogRef.current?.focus({ preventScroll: true });
    }, []);

    // Everything else on the page becomes inert (unclickable, unfocusable,
    // hidden from screen readers) while this is open. The portal makes this
    // view a direct child of <body>, so its siblings there are the whole
    // rest of the page. Only what we flipped gets restored.
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const flipped: HTMLElement[] = [];
        for (const el of Array.from(document.body.children)) {
            if (el !== dialog && el instanceof HTMLElement && !el.inert) {
                el.inert = true;
                flipped.push(el);
            }
        }
        return () => flipped.forEach((el) => (el.inert = false));
    }, []);

    // Enter transition: double requestAnimationFrame so the closed state is
    // painted once before flipping to open (see Overlay.tsx for the details).
    useEffect(() => {
        let raf2: number | undefined;
        const raf1 = requestAnimationFrame(() => {
            raf2 = requestAnimationFrame(() => setOpen(true));
        });
        return () => {
            cancelAnimationFrame(raf1);
            if (raf2 !== undefined) cancelAnimationFrame(raf2);
        };
    }, []);

    // Lock the page's scroll while open, padding <body> by the scrollbar's
    // width on systems where hiding it would shift the layout (Overlay.tsx
    // explains this one too).
    useEffect(() => {
        const prevOverflow = document.body.style.overflow;
        const prevPaddingRight = document.body.style.paddingRight;
        const scrollbarWidth =
            window.innerWidth - document.documentElement.clientWidth;
        document.body.style.overflow = "hidden";
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }
        return () => {
            document.body.style.overflow = prevOverflow;
            document.body.style.paddingRight = prevPaddingRight;
        };
    }, []);

    // Play the exit transition, then unmount. The ref stops a double close
    // (Esc and a click together). A timer, not transitionend, so it still
    // closes instantly under reduced motion, where there's no transition.
    const close = useCallback(() => {
        if (closingRef.current) return;
        closingRef.current = true;
        setOpen(false);
        const reduce = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        window.setTimeout(onClosed, reduce ? 0 : DURATION);
    }, [onClosed]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [close]);

    return (
        // The backdrop matches the portfolio's overlay: #111 at 12% from
        // 900px up, the opaque page colour below it. A click anywhere,
        // the image included, closes it.
        // Plus a 4px blur of the page behind, from 900px up only (below that
        // the backdrop is opaque, so there's nothing to see through). This
        // is /bland's own: the portfolio's Overlay has no blur. The blur
        // fades in and out with the backdrop, since it rides on its opacity.
        <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            onClick={close}
            className={`fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-page outline-none transition-opacity duration-[520ms] ease-spring-gentle motion-reduce:transition-none min-[900px]:bg-overlay/12 min-[900px]:backdrop-blur-[4px] ${
                open ? "opacity-100" : "opacity-0"
            }`}
        >
            {/* Same #fafafa and 8px radius as the card's visual slot. */}
            <div
                className={`relative overflow-hidden rounded-[8px] bg-[#fafafa] transition-transform duration-[520ms] ease-spring-gentle motion-reduce:transition-none ${
                    open ? "scale-100" : "scale-95"
                }`}
            >
                {/* As large as fits the screen with a 16px margin (40px from
                    900px up), keeping its proportions: with width and height
                    both auto, the max-width / max-height caps scale it down
                    evenly. This 2x layer sets the size; the 3x one covers it. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site */}
                <img
                    src={visual.src2x ?? visual.src}
                    alt={visual.alt}
                    className="block h-auto max-h-[calc(100dvh-32px)] w-auto max-w-[calc(100vw-32px)] min-[900px]:max-h-[calc(100dvh-80px)] min-[900px]:max-w-[calc(100vw-80px)]"
                />
                {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site */}
                <img
                    src={visual.src3x}
                    alt=""
                    aria-hidden
                    onLoad={() => setSharp(true)}
                    className={`absolute inset-0 size-full transition-opacity duration-200 ${
                        sharp ? "opacity-100" : "opacity-0"
                    }`}
                />
            </div>
        </div>
    );
}
