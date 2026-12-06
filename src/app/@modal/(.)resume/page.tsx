import ResumeOverlay from "@/components/resume/ResumeOverlay";

// INTERCEPTED route, same idea as (.)work/[slug]: a SOFT navigation to
// /resume (clicking the nav's Resume link) renders the résumé as an overlay in
// the @modal slot, over whichever page is already mounted (home or About). A
// hard load / refresh of /resume falls through to app/resume/page.tsx.
export default function ResumeModal() {
    return <ResumeOverlay />;
}
