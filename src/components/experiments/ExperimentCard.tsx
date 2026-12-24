import { experimentKind, type Experiment } from "@/lib/experiments";

// One experiment card (Figma 1138:74996): a square card-surface (white fill,
// 1px #eee inside edge, 12px smoothed corners, see globals.css) with the
// asset from lib/experiments.ts sitting 24px inside it (p-6), its own corners
// smoothed to 12px too (squircle-12). With no `experiment` it's one of Figma's
// empty placeholders (aria-hidden, nothing to announce).
//
// Width comes from the grid cell (ExperimentsGrid.tsx), square via
// aspect-square. Figma's 600px max isn't needed: once there are two or more
// columns a cell is never wider than about 577px, and a single column should
// fill the width. (A viewport-based cap here broke on Windows: the scrollbar
// is part of the window width, so it kicked in while the grid was still one
// column and left a gap on the right.)
export default function ExperimentCard({
    experiment,
}: {
    experiment?: Experiment;
}) {
    return (
        <div
            aria-hidden={experiment ? undefined : true}
            // cardColor (lib/experiments.ts) overrides card-surface's white
            // when set; an inline style wins over the class. Undefined adds no
            // style at all, so white stays the default. The edge is an
            // outline, so it stays visible on any colour.
            style={{ backgroundColor: experiment?.cardColor }}
            className="card-surface aspect-square w-full p-6"
        >
            {experiment &&
                (experimentKind(experiment.src) === "video" ? (
                    // muted + playsInline: browsers (iOS especially) only
                    // autoplay silent, inline video.
                    <video
                        src={experiment.src}
                        aria-label={experiment.alt}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="block size-full squircle-12 object-cover"
                    />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site
                    <img
                        src={experiment.src}
                        alt={experiment.alt}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="block size-full squircle-12 object-cover"
                    />
                ))}
        </div>
    );
}
