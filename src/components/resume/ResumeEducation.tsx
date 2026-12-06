import { resumeEducation } from "@/lib/resume";

// Figma "Education > Details": one block per school. The school and
// "dates | location" (or just the location when there are no dates), plus one
// line per program entry.
//   Mobile: school above the program (8px apart), schools 16px apart, 14px.
//   Desktop: school in a 140px column left of the program (28px apart),
//     schools 20px apart, 8px.
export default function ResumeEducation() {
    return (
        <div className="flex flex-col gap-4 text-[14px] leading-[17px] whitespace-nowrap min-[900px]:gap-5 min-[900px]:text-[8px] min-[900px]:leading-[10px]">
            {resumeEducation.map((school) => (
                <div
                    key={school.institution}
                    className="flex flex-col gap-2 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-7"
                >
                    <div className="flex flex-col gap-1 min-[900px]:w-[140px] min-[900px]:shrink-0">
                        <p className="font-bold">{school.institution}</p>
                        <p className="text-textSecondarySurface">
                            {school.dates
                                ? `${school.dates} | ${school.location}`
                                : school.location}
                        </p>
                    </div>
                    <div className="flex flex-col gap-1">
                        {school.program.map((line) => (
                            <p key={line}>{line}</p>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
