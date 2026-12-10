// Shapes for the /bland page's content. Every _content/*.ts file is typed with
// these, so a missing field is a type error instead of a blank spot on the page.

// A card's visual: an image or a video, chosen by file extension (see
// _lib/media.ts). `src` is the path from public/, e.g.
// "/bland/what-id-own/design-system-ownership.webp". `alt` is required
// whenever there's a visual, so it can't be forgotten.
export type Visual = {
    src: string;
    alt: string;
};

// One card in a card section: what I did, the proof, and the JD line it answers.
export type ProofCardData = {
    title: string;
    description: string;
    // Optional until the asset exists; the card then shows its empty visual slot.
    visual?: Visual;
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
