import type { CardSectionData } from "./types";
import { imageSet } from "../_lib/media";

// Section 4 (Figma "how-id-work-with-you"). Visuals go in
// public/bland/how-id-work-with-you/. Copy verbatim from Figma.

export const howIdWorkWithYou: CardSectionData = {
    title: "How I’d work with you",
    subtitle: "Your way of working feels familiar.",
    cards: [
        {
            title: "Shipping fast",
            description:
                "Been adapted to a continuous PR workflow through spec-driven development at Precisely, while experimenting the same when building my own portfolio.",
            visual: imageSet("how-id-work-with-you", "shipping-fast", ""),
            jd: "Opening a PR in the morning and merging it that afternoon is completely normal,\nand it's one of the better things about working here.",
        },
        {
            title: "Changing priorities",
            description:
                "Having started my design journey at startups and design agencies, I'm accustomed to shifting priorities without losing sight of delivery timelines or design quality.",
            visual: imageSet("how-id-work-with-you", "changing-priorities", ""),
            jd: "Priorities move around. You might start the week on one surface and spend Wednesday somewhere else, and you'll usually have three or more things going at once.",
        },
        {
            title: "Working with AI",
            description:
                "This has become my everyday workflow. I often work across multiple projects simultaneously, running parallel Claude Code sessions to keep things moving.",
            visual: imageSet("how-id-work-with-you", "working-with-ai", ""),
            jd: "That pace depends on AI tools. Running several Claude sessions at once to keep your PRs moving is an ordinary day around here, and we expect you to keep pushing on how you work.",
        },
        {
            title: "Working together",
            description:
                "At Precisely, my responsibilities extended beyond my own product, collaborating with the design system team and other product teams. Below is a glimpse of that.",
            visual: imageSet("how-id-work-with-you", "working-together", ""),
            jd: "The bar is high and we're not shy about it. We want the design held to the same standard as the model: good enough that other people in voice AI look at what we ship and copy it.",
        },
    ],
};
