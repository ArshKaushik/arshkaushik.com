// "JD:" followed by a line quoted from Bland's job description. Used at the
// bottom of every ProofCard and in section 3 (12px, textSecondarySurface,
// 4px gap, 17px line height on the quote).
//
// Plain text, not <q>: browsers draw quotation marks around <q> and Figma
// has none.
//
// A "\n" in the text is a line break Figma sets by hand. It's kept from 640px
// up, where the quote has the width it was set at; below that the break is
// hidden and the line wraps naturally (the space before it keeps the words
// apart either way).
export default function JdQuote({
    text,
    className = "",
}: {
    text: string;
    className?: string;
}) {
    const lines = text.split("\n");
    return (
        <p
            className={`flex items-start gap-1 text-[12px] text-textSecondarySurface ${className}`}
        >
            <span className="shrink-0">JD:</span>
            <span className="min-w-0 flex-1 leading-[17px]">
                {lines.map((line, i) => (
                    <span key={i}>
                        {i > 0 && (
                            <>
                                {" "}
                                <br className="hidden min-[640px]:inline" />
                            </>
                        )}
                        {line}
                    </span>
                ))}
            </span>
        </p>
    );
}
