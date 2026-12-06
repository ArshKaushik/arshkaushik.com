import { resumeSkills } from "@/lib/resume";

// Figma "Skills > Details": one group per skill area. Each skill is stored on
// its own in lib/resume.ts; joined with ", " they read exactly like the design.
//   Mobile: groups stacked 12px apart, full width, 14px, not justified.
//   Desktop: three 140px columns 28px apart, 8px, justified.
export default function ResumeSkills() {
    return (
        <div className="flex flex-col gap-3 text-[14px] min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-7 min-[900px]:text-[8px]">
            {resumeSkills.map((group) => (
                <div
                    key={group.label}
                    className="flex flex-col gap-1 min-[900px]:w-[140px]"
                >
                    <h3 className="leading-[17px] font-bold min-[900px]:leading-[10px]">
                        {group.label}
                    </h3>
                    <p className="leading-[19.5px] min-[900px]:text-justify min-[900px]:leading-[11.5px]">
                        {group.items.join(", ")}
                    </p>
                </div>
            ))}
        </div>
    );
}
