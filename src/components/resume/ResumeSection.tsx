// One résumé section (Figma "Experience" / "Education" / "Skills").
//   Mobile: the heading (18px) above the section's content, 16px apart.
//   Desktop: the heading (10px) in a fixed 84px column to the left. Figma
//     spaces each desktop heading from its content with a different gap
//     (17 / 22 / 46px) only so that every section's content starts at the
//     same x (84px); a fixed column gives that alignment directly.
export default function ResumeSection({
    heading,
    children,
}: {
    heading: string;
    children: React.ReactNode;
}) {
    return (
        <section className="flex w-full flex-col gap-4 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-0">
            <h2 className="text-[18px] leading-[22px] font-bold tracking-[0.04em] uppercase min-[900px]:w-[84px] min-[900px]:shrink-0 min-[900px]:text-[10px] min-[900px]:leading-[12px]">
                {heading}
            </h2>
            <div className="min-w-0 flex-1">{children}</div>
        </section>
    );
}
