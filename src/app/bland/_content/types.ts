// Shapes for the /bland page's content. Every _content/*.ts file is typed with
// these, so a missing field is a type error instead of a blank spot on the page.

// A card's visual: an image or a video, chosen by file extension (see
// _lib/media.ts). Paths are from public/. `alt` is required whenever there's
// a visual, so it can't be forgotten.
//   • src: the 1x file (752×432, the slot's size), or the video.
//   • src2x: the 2x file. With it, the card lets the browser pick: 1x screens
//     load src, retina screens load src2x.
//   • src3x: the 3x file, loaded only when someone clicks to enlarge. Without
//     it the visual isn't clickable.
// imageSet() in _lib/media.ts fills all three from the 1x/2x/3x folders.
export type Visual = {
    src: string;
    src2x?: string;
    src3x?: string;
    alt: string;
};

// The Generative work card's visual (Figma "generative-work-1"): a video
// across the top with three generated images pinned at its bottom-right
// corner like photos. The layout lives in GenerativeCollage.tsx; this holds
// the files. Enlarged, it lists the video, then every image in `gallery`.
export type Collage = {
    kind: "collage";
    video: {
        // The main file (MP4: every browser plays it, and iPhones replay
        // it reliably).
        src: string;
        // Optional second format, used only by a browser that can't play
        // `src`. The browser downloads just the one it picks.
        fallbackSrc?: string;
        // The video's pixel size, so the enlarged view can reserve its shape.
        width: number;
        height: number;
    };
    // The three pinned photos, in Figma's stacking order (back to front).
    pins: [string, string, string];
    // Full-size images listed after the video when enlarged.
    gallery: Visual[];
};

// One card in a card section: what I did, the proof, and the JD line it answers.
export type ProofCardData = {
    title: string;
    description: string;
    // Optional until the asset exists; the card then shows its empty visual slot.
    // A list of images plays them in order like a GIF (see CardImage.tsx);
    // imageSequence() in _lib/media.ts builds one.
    // A Collage is the Generative work card's own layout.
    visual?: Visual | Visual[] | Collage;
    // The job-description line this card quotes, shown after "JD:".
    jd: string;
};

// Sections 2, 4, 5 and 6: a header and a horizontal row of cards.
export type CardSectionData = {
    title: string;
    subtitle: string;
    cards: ProofCardData[];
};

// The big 40px statements (hero and closing): a black lead sentence, then a
// grey (textSecondaryPage) one in the same paragraph.
export type Statement = {
    lead: string;
    muted: string;
};

// Section 1.
export type HeroData = {
    name: string;
    statement: Statement;
    paragraphs: string[];
};

// Section 3: a header, paragraphs and one JD quote, no cards.
export type WhatIdBeDesigningData = {
    title: string;
    subtitle: string;
    paragraphs: string[];
    jd: string;
};

// A heading with its paragraphs (one "Why Bland" group).
export type ProseGroup = {
    heading: string;
    paragraphs: string[];
};

// Section 7.
export type WhyBlandData = {
    title: string;
    subtitle: string;
    groups: ProseGroup[];
};

// Section 8.
export type ClosingData = {
    statement: Statement;
    followUp: string;
};

// Section 9.
export type FooterLink = {
    label: string;
    href: string;
};

export type FooterData = {
    links: FooterLink[];
    credit: string;
};
