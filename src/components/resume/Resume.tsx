import { resumeSectionHeadings } from "@/lib/resume";
import ResumeHeader from "./ResumeHeader";
import ResumeSection from "./ResumeSection";
import ResumeExperience from "./ResumeExperience";
import ResumeEducation from "./ResumeEducation";
import ResumeSkills from "./ResumeSkills";

// The résumé sheet: the header, then Experience, Education and Skills. All
// copy comes from lib/resume.ts.
//
// Two designs, one set of components. The unprefixed classes in this folder
// are the MOBILE design (Figma 1088:74751, below 900px: full width, 14px text,
// everything stacked); the min-[900px]: classes switch to the DESKTOP sheet
// (Figma 1080:74637: a fixed 724px page, 8px text, columns side by side).
// 900px is the site's existing breakpoint, where the overlay also turns from
// a full-screen page into an inset modal.
//
// Width: w-screen max-w-full fills whatever width the overlay gives it below
// 900px (100vw, clamped to the overlay's real width); from 900px it's the
// designed 724px, displayed at 800px by the zoom below.
//
// [zoom:1.10497] (= 800 / 724) scales the whole desktop sheet up to 800px, the
// same width as the case-study card, so the two overlays match. Everything
// inside grows by that one factor (8px text → ~8.8px), so the layout and look
// are unchanged and the values in this folder stay the Figma ones. `zoom`
// re-lays the text out at the bigger size, so it stays sharp (unlike
// transform: scale()). To pick another width: zoom = width / 724; above
// ~1.215 (880px) the sheet no longer fits a 900px-wide window.
//
// Known trade-off: the zoom puts the header's 1px rule at a fractional y.
// On 2x (Retina) screens it still renders as a solid 1px black line; on 1x
// monitors it smears across two pixel rows at 50% grey. A zoom of 1.108696
// (802.7px) lands it on a whole pixel, but 800px to match the case study was
// preferred.
export default function Resume() {
    return (
        <article className="flex w-screen max-w-full flex-col gap-8 bg-surface px-4 py-7 text-textPrimary min-[900px]:w-[724px] min-[900px]:gap-10 min-[900px]:p-10 min-[900px]:[zoom:1.10497]">
            <ResumeHeader />
            <div className="flex w-full flex-col gap-10">
                <ResumeSection heading={resumeSectionHeadings.experience}>
                    <ResumeExperience />
                </ResumeSection>
                <ResumeSection heading={resumeSectionHeadings.education}>
                    <ResumeEducation />
                </ResumeSection>
                <ResumeSection heading={resumeSectionHeadings.skills}>
                    <ResumeSkills />
                </ResumeSection>
            </div>
        </article>
    );
}
