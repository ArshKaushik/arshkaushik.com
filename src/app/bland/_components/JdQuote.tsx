// "JD:" followed by a line quoted from Bland's job description. Used at the
// bottom of every ProofCard and in section 3. Plain text, not <q>: browsers
// draw quotation marks around <q> automatically and Figma has none.
// Styled in phase 2.
export default function JdQuote({ text }: { text: string }) {
    return (
        <p>
            <span>JD:</span> <span>{text}</span>
        </p>
    );
}
