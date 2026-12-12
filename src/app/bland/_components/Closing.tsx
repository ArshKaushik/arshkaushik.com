import type { ClosingData } from "../_content/types";
import Column from "./Column";
import Statement from "./Statement";

// Section 8 (the first Figma "footer" frame): the closing statement and the
// 16px follow-up line, 36px apart, 24px padding. Same Statement as the hero.
export default function Closing({ closing }: { closing: ClosingData }) {
    return (
        <Column>
            <section className="flex w-full flex-col items-start gap-9 p-6">
                <Statement statement={closing.statement} as="h2" />
                <p className="text-[16px] text-textPrimary">{closing.followUp}</p>
            </section>
        </Column>
    );
}
