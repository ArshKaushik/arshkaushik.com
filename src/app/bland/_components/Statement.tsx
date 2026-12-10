import type { Statement as StatementData } from "../_content/types";

// The big 40px statement shared by the hero and the closing: a black lead
// sentence followed by a grey one in the same paragraph, 548px wide in Figma.
export default function Statement({
    statement,
    as: Tag,
}: {
    statement: StatementData;
    as: "h1" | "h2";
}) {
    return (
        <Tag className="w-full max-w-[548px] text-[40px] text-textPrimary">
            {statement.lead}{" "}
            <span className="text-textSecondaryPage">{statement.muted}</span>
        </Tag>
    );
}
