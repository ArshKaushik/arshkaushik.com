import type { CardSectionData } from "./types";
import { imageSequence, imageSet } from "../_lib/media";

// Section 2 (Figma "what-id-own"). Visuals go in public/bland/what-id-own/,
// one file per size in 1x/, 2x/ and 3x/ (see imageSet in _lib/media.ts).
// Copy verbatim from Figma. A "\n" in a JD line is a line break Figma sets by
// hand; it applies from 640px up (see JdQuote.tsx).

export const whatIdOwn: CardSectionData = {
    title: "What I’d own",
    subtitle: "And what I've already done.",
    cards: [
        {
            title: "Design system ownership",
            description:
                "Maintained an enterprise design system beyond Figma, bringing it into production and enabling AI agents to use it to accelerate the team's design-to-code workflow.",
            visual: imageSet("what-id-own", "design-system-ownership", ""),
            jd: "The design system. Architecture, components, and motion. You should be familiar with design.md files and enforcing usage in an AI-driven environment.",
        },
        {
            title: "Interaction design",
            description:
                "Designed complex interfaces with careful attention to how each interaction behaves, making technical workflows feel intuitive and reducing friction along the way.",
            visual: imageSet("what-id-own", "interaction-design", ""),
            jd: "Interaction design for major surfaces, from how something\nshould behave through the shipped UI.",
        },
        {
            title: "Visual direction",
            description:
                "Explored and iterated on visual directions to elevate the craft of existing products, paying close attention to the finer details that shape the overall experience.",
            visual: imageSequence("what-id-own", "visual-direction", "visual-direction", 11, ""),
            jd: "Establishing the product’s visual direction and evolving\nit as the product surfaces expand.",
        },
        {
            title: "Frontend polish",
            description:
                "Been experimenting with agentic frontend precision through a personal dashboard project, while maintaining their visual and interaction details.",
            visual: imageSet("what-id-own", "frontend-polish", ""),
            jd: "Pushing PRs of frontend polish in the codebase\n(don’t worry, we’re very AI-friendly).",
        },
        {
            title: "Solving product problems",
            description:
                "Working across consumer and enterprise products has shaped how I approach problems at their root, balancing user needs with technical feasibility.",
            visual: imageSet("what-id-own", "solving-product-problems", ""),
            jd: "Contribute to solving product problems with the lead designer and PM,\nthen taking the craft the rest of the way.",
        },
    ],
};
