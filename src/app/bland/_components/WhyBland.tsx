import type { WhyBlandData } from "../_content/types";
import SectionPlaceholder from "./SectionPlaceholder";

// Section 7: header plus the titled paragraph groups. Built in phase 2.
export default function WhyBland({ section }: { section: WhyBlandData }) {
    return <SectionPlaceholder name={section.title} />;
}
