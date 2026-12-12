import type { CardSectionData } from "./types";
import { imageSequence, imageSet } from "../_lib/media";

// Section 6, "A few bonuses, too". Its Figma layer is named
// "what-you-looking-for", so this file and its asset folder
// (public/bland/bonuses/) are named after the heading. Copy verbatim from Figma.

export const bonuses: CardSectionData = {
    title: "A few bonuses, too",
    subtitle: "Because, why not?",
    cards: [
        {
            title: "Brand-level thinking",
            description:
                "At an edtech startup, I explored visual directions beyond the product itself, experimenting with brand expression, and art direction for a bootcamp launch.",
            // Plays brand-level-thinking-1 … -7 in a loop (public/bland/bonuses/*/blt/).
            visual: imageSequence("bonuses", "blt", "brand-level-thinking", 7, ""),
            jd: "Product has the opportunity to both work with and make changes to our brand.",
        },
        {
            title: "Generative work",
            description:
                "Recently, I've been experimenting with scroll-driven interactions on my portfolio and using ChatGPT to generate imagery with a distinct, consistent visual language.",
            jd: "Motion or generative visual work",
        },
        {
            title: "Frontend code",
            description:
                "Building on my CS background, I'm diving deeper into Next.js, TypeScript and motion libraries, using my portfolio as a playground to bring my visual ideas to life.",
            visual: imageSet("bonuses", "frontend-code", ""),
            jd: "Ability to write coherent FE code",
        },
    ],
};
