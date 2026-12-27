import type { CaseStudyAddon } from "@/lib/case-studies";
import AddonSequence from "@/components/case-study/AddonSequence";

// An add-on asset (Figma "addon-asset", 1682:123888): a product shot, a
// video, or a GIF-like sequence of images, placed between two case study
// sections. No frame of its own: the asset carries any background, corners
// or device chrome. The data says where each one goes (types.ts).
//
// Sizes: each size is a full class string, because Tailwind only creates
// classes it can see written out whole. "default" is Figma's 940×620:
//   • width: 940px when there's room; otherwise the space beside the column
//     (100cqw, PageColumn's wrapper) minus 50px each side, as in Figma at
//     1440; never narrower than the column (100%). So 940 at 1440, 700 at
//     1200, the column's width from 1000 down and on phones.
//   • height follows the 940:620 shape, reserved before the asset loads so
//     the text below never jumps.
// self-center centres it on the column even when it's wider than the column,
// reaching out equally on both sides.
const SIZE = {
    default: "aspect-[940/620] w-[clamp(100%,calc(100cqw-100px),940px)]",
} as const;

// The asset fills the box. Exported at 940:620 (3760×2480 at 4x), it's
// never cropped.
const FILL = "absolute inset-0 size-full object-cover";

// priority: the add-on is likely on screen as the page opens (it sits right
// after the hero), so it loads straight away at high priority instead of
// lazily. Usually the biggest thing on screen at load, so this is what speed
// tools time the page by.
export default function AddonAsset({
    addon,
    priority = false,
}: {
    addon: CaseStudyAddon;
    priority?: boolean;
}) {
    return (
        <div
            className={`relative shrink-0 self-center ${SIZE[addon.size ?? "default"]}`}
        >
            {addon.kind === "image" && (
                // Plain <img>, not next/image, for the same reason as the
                // case study cards (see PointCard in CaseStudyDetail.tsx).
                // eslint-disable-next-line @next/next/no-img-element -- see above
                <img
                    src={addon.src}
                    alt={addon.alt}
                    loading={priority ? "eager" : "lazy"}
                    fetchPriority={priority ? "high" : undefined}
                    decoding="async"
                    draggable={false}
                    className={FILL}
                />
            )}

            {/* Muted, looping and inline, so browsers let it autoplay; they
                also pause it while it's off screen. The poster shows until
                it plays, and stays if autoplay is blocked (iPhone Low Power
                Mode). It plays for everyone, reduced-motion included. */}
            {addon.kind === "video" && (
                <video
                    src={addon.src}
                    poster={addon.poster}
                    aria-label={addon.alt}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className={FILL}
                />
            )}

            {addon.kind === "sequence" && (
                <AddonSequence
                    frames={addon.frames}
                    frameMs={addon.frameMs}
                    alt={addon.alt}
                    priority={priority}
                />
            )}
        </div>
    );
}
