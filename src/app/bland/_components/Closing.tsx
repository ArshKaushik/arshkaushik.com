import type { ClosingData } from "../_content/types";
import SectionPlaceholder from "./SectionPlaceholder";

// Section 8: the closing statement and follow-up line. Built in phase 2.
export default function Closing({ closing }: { closing: ClosingData }) {
    void closing; // used once the section is built
    return <SectionPlaceholder name="closing statement" />;
}
