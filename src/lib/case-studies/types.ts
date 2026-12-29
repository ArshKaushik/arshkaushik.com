export type CaseStudyMeta = { label: string; value: string }; 

export type CaseStudyPoint = { // 'What I did' & 'Impact' points
    lead: string;
    body: string;
    asset?: string;
    assetAlt?: string;
};

export type CaseStudy = {
    slug: string; // URL id for the detail route, e.g. "design-system" → /work/design-system
    title: string;
    subtitle: string;
    thumbnail?: string;
    meta: CaseStudyMeta[];
    context: string; // Company context
    problem: string;
    realProblem: string;
    whatIDid: CaseStudyPoint[];
    impact: CaseStudyPoint[];
    hardestCall: string;
    addons?: CaseStudyAddon[]; // Extra visuals placed between sections (optional)
};

// The page's sections, in order. An add-on names the one it sits below.
export type CaseStudySection =
    | "hero"
    | "context"
    | "problem"
    | "realProblem"
    | "whatIDid"
    | "impact"
    | "hardestCall";

// An add-on asset (Figma "addon-asset"): a visual between two sections.
// Several with the same `after` stack one after another, in list order.
// kind "image" is one still; "sequence" plays its frames in turn like a GIF
// (2+ frames, each held frameMs, default 3000); "video" is a muted loop,
// with loopDelayMs of pause on the last frame between loops (default none).
export type CaseStudyAddon = {
    after: CaseStudySection;
    size?: "default"; // 940×620 at most; "mid" / "small" to come
    alt: string; // What it shows, for screen readers
} & (
    | { kind: "image"; src: string }
    | { kind: "video"; src: string; poster: string; loopDelayMs?: number }
    | {
          kind: "sequence";
          frames: [string, string, ...string[]];
          frameMs?: number;
      }
);
