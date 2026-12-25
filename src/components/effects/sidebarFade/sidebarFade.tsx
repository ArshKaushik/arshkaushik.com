import { SIDEBAR_BLUR_MASK, SIDEBAR_BLUR_PX, SIDEBAR_FILL } from "./settings";

// The sidebar's background: a grey fill that fades out to the right, with a
// blur behind it, so case-study cards fade out under the sidebar instead of
// being cut. All values live in settings.ts.
//
// Two layers, in paint order: the fill, then the blur on top of it. Both sit
// at -z-10, so they stay behind the sidebar's links but inside its own
// stacking context. Place this as the first child of a positioned element.

const fill = `linear-gradient(to right, ${SIDEBAR_FILL.map(
    ([at, a]) => `color-mix(in srgb, var(--color-page) ${a * 100}%, transparent) ${at}%`,
).join(", ")})`;

const blur = `blur(${SIDEBAR_BLUR_PX}px)`;

export default function SidebarFade() {
    return (
        <>
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10"
                style={{ backgroundImage: fill }}
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    backdropFilter: blur,
                    WebkitBackdropFilter: blur,
                    maskImage: SIDEBAR_BLUR_MASK,
                    WebkitMaskImage: SIDEBAR_BLUR_MASK,
                }}
            />
        </>
    );
}
