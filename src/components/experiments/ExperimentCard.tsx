import { experimentKind, type Experiment } from "@/lib/experiments";

// One experiment card (Figma 1138:74996): a white square with dashed lines on
// all four sides, and the asset from lib/experiments.ts sitting 24px inside it
// (p-6 in Figma). With no `experiment` it's one of Figma's empty placeholders
// (aria-hidden, nothing to announce).
//
// Lines: every card draws its own four, so a card at the end of a short last
// row still gets a right line and the last row gets bottom lines. To keep a
// shared edge a single 1px line instead of two side by side, each card is 1px
// bigger than its grid cell and hangs 1px out to the right and bottom
// (-mr-px -mb-px), so its right / bottom line lands on the next card's left /
// top line. Both lines are the same length at the same position, so their
// dashes match exactly, and every line sits where Figma has it (cell edges).
// The outermost left and right lines are clipped off by ExperimentsGrid, so
// main's rails draw those edges.
//
// [background-position:…]: `dashed` centres each line's dash pattern on its
// edge, so where a corner fell in the 20px dash/gap cycle depended on the
// card's size, and corners where four cards meet often showed a gap. Here
// every line starts its pattern at the card's top-left (layer order: top,
// bottom, left, right), so each corner begins with a dash, the way Figma
// draws dashed strokes. Shared edges still match: both cards start the shared
// line from the same point.
//
// The asset is 24px in from the cell on every side: top/left 24px, and 49px
// off the size because the card is 1px bigger than the cell.
//
// Figma's 600px cap (601 here: the 1px overlap) only applies from 1060px up.
// Below that the grid is a single column (two 380px columns need 760px of
// main = a 1060px window), and a capped card would stop short of the rail.
// Square via aspect-square, so capping the width caps the height too.
export default function ExperimentCard({
    experiment,
}: {
    experiment?: Experiment;
}) {
    return (
        <div
            aria-hidden={experiment ? undefined : true}
            // cardColor (lib/experiments.ts) overrides bg-surface's white when
            // set; an inline style wins over the class. Undefined adds no
            // style at all, so white stays the default. Only background-COLOR
            // changes: the dashed lines are background-IMAGE layers painted on
            // top of it, so they stay visible on any colour.
            style={{ backgroundColor: experiment?.cardColor }}
            className="relative -mr-px -mb-px aspect-square w-[calc(100%+1px)] dashed dash-x dash-y bg-surface [background-position:left_top,left_bottom,left_top,right_top] min-[1060px]:max-w-[601px]"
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
                        className="absolute top-6 left-6 block size-[calc(100%-49px)] object-cover"
                    />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- plain <img> like every other image on the site
                    <img
                        src={experiment.src}
                        alt={experiment.alt}
                        loading="lazy"
                        decoding="async"
                        className="absolute top-6 left-6 block size-[calc(100%-49px)] object-cover"
                    />
                ))}
        </div>
    );
}
