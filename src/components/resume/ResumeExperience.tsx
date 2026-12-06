import { resumeExperience } from "@/lib/resume";

// Figma "Exp": one block per role, 20px apart. Each role is the company
// details (company / title / "dates | location") plus the bullet points.
//   Mobile: details above the bullets (12px apart), 14px text, bullets not
//     justified.
//   Desktop: details in a 140px column left of the bullets (16px apart), 8px
//     text, bullets justified.
//
// Figma draws the Pratt DX bullets (the ones with a bold lead) as a separate
// "Custom Bullet" frame, a workaround for mixing bold and regular text in one
// list item. Here they're the same <li> as every other bullet, with the lead
// in a bold <span>, so every role uses one list style.
export default function ResumeExperience() {
    return (
        <div className="flex flex-col gap-5">
            {resumeExperience.map((role) => (
                <div
                    key={role.company}
                    className="flex flex-col gap-3 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-4"
                >
                    <div className="flex flex-col gap-1 text-[14px] leading-[17px] whitespace-nowrap min-[900px]:w-[140px] min-[900px]:shrink-0 min-[900px]:text-[8px] min-[900px]:leading-[10px]">
                        <p className="font-bold">{role.company}</p>
                        <p>{role.title}</p>
                        <p className="text-textSecondarySurface">
                            {role.dates} | {role.location}
                        </p>
                    </div>
                    <ul className="flex min-w-0 flex-1 list-disc flex-col gap-1 ps-[21px] text-[14px] leading-[19.5px] min-[900px]:ps-3 min-[900px]:text-justify min-[900px]:text-[8px] min-[900px]:leading-[11.5px]">
                        {role.points.map((point) => (
                            <li key={point.body}>
                                {point.lead && (
                                    <span className="font-bold">
                                        {point.lead}:{" "}
                                    </span>
                                )}
                                {point.body}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
