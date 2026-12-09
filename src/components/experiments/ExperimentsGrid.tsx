import { experiments } from "@/lib/experiments";
import ExperimentCard from "./ExperimentCard";

// While lib/experiments.ts is empty, Figma 1138:74980's six empty cards stand
// in so the page isn't blank. Once there's one real entry they disappear.
const placeholderCount = 6;

// The wrapping grid of square cards. Figma uses a wrapping flex row with
// cards min 380px (and a 600px max from 1060px up, see ExperimentCard.tsx);
// a CSS grid with auto-fill keeps the same rule (as many 380px+ columns as
// fit, sharing the width) without flex's habit of stretching a short last
// row's cards wider than the rest.
// min(380px, 100%): on a phone narrower than 380px the one column shrinks to
// fit instead of overflowing.
//
// clip-path inset(0 0 -1px 1px): the cards hang 1px out right and bottom
// (see ExperimentCard.tsx). The 1px left inset cuts the first column's left
// lines and the right edge cuts a full row's last right line (hanging just
// outside), so main's rails draw both outer edges with no doubled or
// mismatched dashes. A short last row's right line sits further in, so it
// isn't cut. The -1px bottom lets the last row's bottom lines, which hang just
// below the grid, show.
export default function ExperimentsGrid() {
    return (
        <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(380px,100%),1fr))] [clip-path:inset(0_0_-1px_1px)]">
            {experiments.length > 0
                ? experiments.map((experiment) => (
                      <ExperimentCard
                          key={experiment.src}
                          experiment={experiment}
                      />
                  ))
                : Array.from({ length: placeholderCount }, (_, i) => (
                      <ExperimentCard key={i} />
                  ))}
        </div>
    );
}
