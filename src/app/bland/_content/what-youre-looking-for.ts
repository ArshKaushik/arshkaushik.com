import type { CardSectionData } from "./types";
import { imageSet } from "../_lib/media";

// Section 5, "I know what you're looking for". Its Figma layer is also named
// "how-id-work-with-you" (a duplicate), so this file and its asset folder
// (public/bland/what-youre-looking-for/) are named after the heading.
// Copy verbatim from Figma.

export const whatYoureLookingFor: CardSectionData = {
    title: "I know what you’re looking for",
    subtitle: "Here’s what I have to show.",
    cards: [
        {
            title: "Visual work that stands on its own",
            description:
                "It's hard to capture the breadth of my visual work in a single card, but here's a glimpse of what I've designed across different products and industries.",
            visual: imageSet("what-youre-looking-for", "visual-work-that-stands", ""),
            jd: "We want to open your portfolio, look at something you shipped, and be genuinely impressed. You have opinions about how software should look in the age of generative design.",
        },
        {
            title: "A design system that made it into production",
            description:
                "At Precisely, we took our design system beyond Figma and into code, making it accessible to AI agents, accelerating our design-to-development workflow by 30%.",
            visual: imageSet("what-youre-looking-for", "design-system-made-into-production", ""),
            jd: "A clean Figma library matters less to us than how it was\nadopted and used in a product.",
        },
        {
            title: "Real depth in interaction design",
            description:
                "While interaction craft wasn't always a priority in enterprise projects, it's something I've genuinely enjoyed exploring, particularly during my time at startups.",
            visual: imageSet("what-youre-looking-for", "real-depth-in-interaction-design", ""),
            jd: "Snappy hover state animations, what happens in the gap between a click and a\nresult, how a dense table behaves while it's loading or empty or wrong.",
        },
        {
            title: "Comfortability with AI coding tools",
            description:
                "They're my friends, colleagues and brainstorming partners at this point. Lately, I've been exploring Superset to manage parallel coding sessions.",
            visual: imageSet("what-youre-looking-for", "comfortability-with-ai-coding-tools", ""),
            jd: "You aren’t afraid to implement\nfrontend polish.",
        },
        {
            title: "4+ years shipping web products",
            description:
                "I've been designing web products since 2021, spanning consumer and complex enterprise experiences, with some mobile design along the way.",
            visual: imageSet("what-youre-looking-for", "years-shipping-web-products", ""),
            jd: "including time as the designer at an early-stage B2B SaaS company. You've worked on hard surfaces: data-heavy dashboards, workflow tools, anything where the user configures behavior instead of filling in fields.",
        },
        {
            title: "Curiosity about the product itself",
            description:
                "I love working with engineers to understand how systems behave beneath the interface, helping me design experiences that not only feel good but actually work.",
            visual: imageSet("what-youre-looking-for", "curiosity-about-the-product-itself", ""),
            jd: "You ask engineers how things work, you want to know how the agents behave a level below the screens, and you go get that context rather than waiting for it in a ticket. We’re a lean team and each of us needs to know the product well enough to prioritize which features get built or not.",
        },
        {
            title: "Fluency with current tools",
            description:
                "This page was designed in Figma and developed using cmux. I explore new AI tools almost every week to see how they could fit into my workflow.",
            visual: imageSet("what-youre-looking-for", "fluency-with-current-tools", ""),
            jd: "Figma mastery is assumed. Past that, you're using Weave, Flora, or whatever comes after them, along with modern prototyping tools, as part of how you normally work.",
        },
    ],
};
