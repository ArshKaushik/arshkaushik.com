import type { FooterData } from "../_content/types";
import SectionPlaceholder from "./SectionPlaceholder";

// Section 9: the Portfolio / Resume / LinkedIn / Email links and the credit
// line. Named BlandFooter so it isn't mixed up with the portfolio's
// components/sections/Footer.tsx. Built in phase 2.
export default function BlandFooter({ footer }: { footer: FooterData }) {
    void footer; // used once the section is built
    return <SectionPlaceholder name="footer (links + credit)" />;
}
