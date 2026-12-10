import type { HeroData } from "../_content/types";
import Column from "./Column";
import Statement from "./Statement";

// Section 1 (Figma "hero"): 24px padding, 36px between the name, the
// statement and the intro paragraphs (16px / 22px, 16px apart).
export default function Hero({ hero }: { hero: HeroData }) {
    return (
        <Column>
            <section className="flex w-full flex-col items-start gap-9 p-6">
                <p className="text-[14px] leading-[20px] text-textPrimary">
                    {hero.name}
                </p>
                <Statement statement={hero.statement} as="h1" />
                <div className="flex w-full flex-col items-start gap-4 text-[16px] leading-[22px] text-textPrimary">
                    {hero.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>
            </section>
        </Column>
    );
}
