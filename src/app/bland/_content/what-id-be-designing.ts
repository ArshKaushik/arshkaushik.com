import type { WhatIdBeDesigningData } from "./types";

// Section 3 (Figma "what-id-be-designing"): header, two paragraphs and one JD
// quote, no cards. Copy verbatim from Figma.

export const whatIdBeDesigning: WhatIdBeDesigningData = {
    title: "What I’d be designing",
    subtitle: "The complexity feels familiar.",
    paragraphs: [
        "I've spent much of my time designing interfaces where users aren't simply filling out forms. They're configuring how complex systems behave, monitoring their health and making decisions based on their outputs.",
        "Designing for non-deterministic voice agents introduces another dimension to that challenge. One I'd love to explore further.",
    ],
    jd: "Customers use our dashboard to build, test, evaluate, and run LLM voice agents. Behavior gets configured instead of scripted, none of the outputs are deterministic. Our users are technical and non-technical, from CIOs and call center experts to our in-house FDE team.",
};
