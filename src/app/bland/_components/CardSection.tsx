import type { CardSectionData } from "../_content/types";
import Column from "./Column";
import SectionHeader from "./SectionHeader";
import ProofCard from "./ProofCard";
import SectionPlaceholder from "./SectionPlaceholder";

// A card section (2, 4, 5 and 6): its header in the 600px Column, then the
// cards in a full-width row. The row's left padding will equal the space
// beside the Column, so the first card lines up with the text while the row
// scrolls to the screen's right edge under the right-edge fade. Layout,
// scrolling and fade come in phase 2.
export default function CardSection({ section }: { section: CardSectionData }) {
    if (section.cards.length === 0) {
        return <SectionPlaceholder name={section.title} />;
    }
    return (
        <section>
            <Column>
                <SectionHeader title={section.title} subtitle={section.subtitle} />
            </Column>
            <div>
                {section.cards.map((card) => (
                    <ProofCard key={card.title} card={card} />
                ))}
            </div>
        </section>
    );
}
