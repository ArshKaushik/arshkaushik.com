"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PausedLoopVideo from "./PausedLoopVideo";

// Click-to-enlarge for a card's visual. Wraps whatever the card shows
// (children) in a button; clicking opens a view listing `items` one under
// another, each as large as fits the screen. One item sits in the middle of
// the screen; several scroll.
//
// Used by CardImage (still images and frame loops) and GenerativeCollage
// (a video plus a gallery of images).

// One thing in the enlarged view.
export type EnlargedItem =
    | {
          kind: "image";
          // Shown first: usually the 2x file, already cached from the card.
          src: string;
          // Optional sharper file that fades in over `src` once it loads.
          hiSrc?: string;
          alt: string;
      }
    | {
          kind: "video";
          src: string;
          // A second format, if any (see Collage in _content/types.ts).
          fallbackSrc?: string;
          // The video's own pixel size. It reserves the right shape before
          // the file loads, so the list doesn't jump.
          width: number;
          height: number;
          alt: string;
      };

// The open/close transition length, the same 520ms the portfolio's overlay
// uses (components/layout/Overlay.tsx).
const DURATION = 520;

// As large as fits the screen with a 16px margin (40px from 900px up),
// keeping its proportions: with width and height both auto, the max-width /
// max-height caps scale it down evenly. So every item fits on screen whole.
const fit =
    "block h-auto max-h-[calc(100dvh-32px)] w-auto max-w-[calc(100vw-32px)] min-[900px]:max-h-[calc(100dvh-80px)] min-[900px]:max-w-[calc(100vw-80px)]";

export default function Enlargeable({
    label,
    items,
    cursor = "zoom",
    children,
}: {
    // The card title: the enlarged view's accessible name and the click
    // target's ("Enlarge: …"), since the images themselves have empty alt.
    label: string;
    items: EnlargedItem[];
    // The pointer over the visual: a magnifier (zoom-in) by default, or the
    // regular hand for a visual whose click reveals more than a bigger copy.
    cursor?: "zoom" | "pointer";
    // The visual. The button around it is a Tailwind `group`, so children
    // can react to its hover / keyboard focus with group-hover: etc.
    children: React.ReactNode;
}) {
    const [enlarged, setEnlarged] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    // Whether the view was opened from the keyboard (Enter / Space on the
    // focused visual) rather than a mouse click or tap.
    const openedByKeyRef = useRef(false);
    const returnFocusRef = useRef(false);

    const onClosed = useCallback(() => {
        returnFocusRef.current = openedByKeyRef.current;
        setEnlarged(false);
    }, []);

    // After closing, if it was opened from the keyboard, hand focus back to
    // the visual that opened it, so Tab continues from the card instead of
    // the top of the page (its focus ring shows where you are). Opened by
    // mouse, focus isn't handed back: the browser would draw that same ring
    // around the visual, which a mouse user doesn't need.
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

    return (
        <>
            {/* The slot clips its contents (overflow-hidden), so the browser's
                focus outline is pulled 2px inside the edge to stay visible. */}
            <button
                ref={triggerRef}
                type="button"
                aria-label={`Enlarge: ${label}`}
                onClick={(e) => {
                    // A keyboard press "clicks" with detail 0; a real mouse
                    // click or tap counts 1 or more.
                    openedByKeyRef.current = e.detail === 0;
                    setEnlarged(true);
                }}
                className={`group absolute inset-0 size-full focus-visible:outline-offset-[-2px] ${
                    cursor === "pointer" ? "cursor-pointer" : "cursor-zoom-in"
                }`}
            >
                {children}
            </button>
            {/* createPortal renders the enlarged view as a direct child of
                <body> instead of inside the card. Inside the card it would be
                trapped by the row's horizontal scroll container (and the
                slot's overflow-hidden), which clip anything that leaves them. */}
            {enlarged &&
                createPortal(
                    <Enlarged
                        items={items}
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
    items,
    label,
    onClosed,
}: {
    items: EnlargedItem[];
    label: string;
    onClosed: () => void;
}) {
    // `open` drives the transition; it flips true one frame after mounting.
    const [open, setOpen] = useState(false);
    // Which items' sharper files have loaded, so each can fade in.
    const [sharp, setSharp] = useState<boolean[]>([]);
    const closingRef = useRef(false);
    const dialogRef = useRef<HTMLDivElement>(null);
    // False while the current press is on the view's scrollbar, so dragging
    // the scrollbar doesn't count as a click that closes it.
    const closeOnClickRef = useRef(true);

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
        // the items included, closes it.
        // Plus a 4px blur of the page behind, from 900px up only (below that
        // the backdrop is opaque, so there's nothing to see through). This
        // is /bland's own: the portfolio's Overlay has no blur. The blur
        // fades in and out with the backdrop, since it rides on its opacity.
        //
        // Several items are listed top to bottom, 16px apart, and the view
        // scrolls (the page behind stays locked). A single item sits in the
        // middle of the screen: the column's my-auto centres it when it's
        // shorter than the screen and lets it scroll from the top when it's
        // taller (plain centring would cut off the top).
        <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            // A press at or past clientWidth landed on the scrollbar (on
            // systems whose scrollbars take up space), not on the view.
            onPointerDown={(e) => {
                closeOnClickRef.current =
                    e.nativeEvent.offsetX < e.currentTarget.clientWidth ||
                    e.target !== e.currentTarget;
            }}
            onClick={() => {
                if (closeOnClickRef.current) close();
            }}
            className={`fixed inset-0 z-50 flex cursor-zoom-out flex-col items-center overflow-y-auto overscroll-contain bg-page outline-none transition-opacity duration-[520ms] ease-spring-gentle motion-reduce:transition-none min-[900px]:bg-overlay/12 min-[900px]:backdrop-blur-[4px] ${
                open ? "opacity-100" : "opacity-0"
            }`}
        >
            <div
                // pb-20 below 900px: room under the last item so the close
                // button (20px from the bottom, 44px tall) never covers it.
                className={`my-auto flex flex-col items-center gap-4 pt-4 pb-20 transition-transform duration-[520ms] ease-spring-gentle motion-reduce:transition-none min-[900px]:py-10 ${
                    open ? "scale-100" : "scale-95"
                }`}
            >
                {/* Each item: same #fafafa and 8px radius as the card's
                    visual slot. */}
                {items.map((item, i) => (
                    <div
                        key={item.src}
                        className="relative overflow-hidden rounded-[8px] bg-[#fafafa]"
                    >
                        {item.kind === "video" ? (
                            // Plays on open, like in the card, with the same
                            // pause between runs. width/height give it its
                            // shape before the file loads.
                            <PausedLoopVideo
                                src={item.src}
                                fallbackSrc={item.fallbackSrc}
                                width={item.width}
                                height={item.height}
                                aria-label={item.alt || undefined}
                                className={fit}
                            />
                        ) : (
                            <>
                                {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site */}
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className={fit}
                                />
                                {/* The sharper file, if any, fades in on top. */}
                                {item.hiSrc && (
                                    // eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site
                                    <img
                                        src={item.hiSrc}
                                        alt=""
                                        aria-hidden
                                        onLoad={() =>
                                            setSharp((s) => {
                                                const next = [...s];
                                                next[i] = true;
                                                return next;
                                            })
                                        }
                                        className={`absolute inset-0 size-full transition-opacity duration-200 ${
                                            sharp[i] ? "opacity-100" : "opacity-0"
                                        }`}
                                    />
                                )}
                            </>
                        )}
                    </div>
                ))}
            </div>
            {/* Close button, below 900px only: there the view fills the
                screen, so there's no backdrop to click and usually no Esc
                key. Fixed at the bottom centre so it stays put while the
                list scrolls. A 44px circle (a comfortable tap target) with
                the cards' fill and #eee border (inset ring, as on ProofCard)
                and a soft shadow. The 24px cross is two 2px strokes with
                round ends, matching the site's rounded corners, in the grey
                of the portfolio's other icon. It slides up with the view,
                like the portfolio's Back pill (BackNav.tsx). A tap anywhere
                still closes too; this just makes the way out visible. */}
            <button
                type="button"
                aria-label="Close"
                onClick={close}
                className={`fixed bottom-5 left-1/2 flex size-11 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-surface shadow-[0px_2px_8px_0px_rgba(17,17,17,0.12)] ring-1 ring-[#eee] ring-inset transition-transform duration-[520ms] ease-spring-gentle motion-reduce:transition-none min-[900px]:hidden ${
                    open ? "translate-y-0" : "translate-y-[100vh]"
                }`}
            >
                {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site */}
                <img
                    src="/icons/close-line.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="block"
                />
            </button>
        </div>
    );
}
