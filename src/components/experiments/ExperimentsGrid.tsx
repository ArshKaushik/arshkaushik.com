import { experiments } from "@/lib/experiments";
import ExperimentCard from "./ExperimentCard";

// While lib/experiments.ts is empty, Figma 1138:74980's six empty cards stand
// in so the page isn't blank. Once there's one real entry they disappear.
const placeholderCount = 6;

// The wrapping grid of square cards, 16px apart (gap-4) both ways. Figma uses
// a wrapping flex row with cards min 380px (its 600px max is never reached
// here, see ExperimentCard.tsx); a CSS grid with auto-fill keeps the
// same rule (as many 380px+ columns as fit, sharing the width) without flex's
// habit of stretching a short last row's cards wider than the rest.
// min(380px, 100%): on a phone narrower than 380px the one column shrinks to
// fit instead of overflowing.
export default function ExperimentsGrid() {
    return (
        <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(min(380px,100%),1fr))] gap-4">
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
