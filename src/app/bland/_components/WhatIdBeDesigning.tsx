import type { WhatIdBeDesigningData } from "../_content/types";
import SectionPlaceholder from "./SectionPlaceholder";

// Section 3: header, two paragraphs and a JdQuote, no cards. Built in phase 2.
export default function WhatIdBeDesigning({
    section,
}: {
    section: WhatIdBeDesigningData;
}) {
    return <SectionPlaceholder name={section.title} />;
}
