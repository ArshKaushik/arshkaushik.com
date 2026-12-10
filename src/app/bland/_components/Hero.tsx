import type { HeroData } from "../_content/types";
import SectionPlaceholder from "./SectionPlaceholder";

// Section 1: name, the big statement, the intro paragraphs. Built in phase 2.
export default function Hero({ hero }: { hero: HeroData }) {
    void hero; // used once the section is built
    return <SectionPlaceholder name="hero" />;
}
