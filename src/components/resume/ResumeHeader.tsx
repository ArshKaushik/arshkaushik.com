import { resumeHeader } from "@/lib/resume";

// Figma "Header": name + tagline, then two link columns (portfolio + LinkedIn,
// phone + email), with the dark rule underneath.
//   Mobile: name block on top, the two columns side by side below it, each
//     taking half the width.
//   Desktop: all three in one row, the link columns 140px wide; items-end
//     bottom-aligns the two shorter link columns with the name block.
// pb-[23px], not Figma's 24: Figma draws the 1px rule inside the padding,
// CSS adds the border below it, so 23 + 1 keeps the designed height.
export default function ResumeHeader() {
    const { name, tagline, location, portfolio, linkedIn, phone, email } =
        resumeHeader;

    return (
        <header className="flex w-full flex-col gap-7 border-b border-textPrimary pb-[23px] whitespace-nowrap min-[900px]:flex-row min-[900px]:items-end">
            <div className="flex flex-col gap-2 min-[900px]:w-[224px] min-[900px]:shrink-0 min-[900px]:gap-1">
                <h1 className="text-[20px] leading-[25px] font-bold tracking-[0.04em] uppercase min-[900px]:text-[12px] min-[900px]:leading-[15px]">
                    {name}
                </h1>
                <p className="text-[14px] leading-[17px] min-[900px]:text-[8px] min-[900px]:leading-[10px]">
                    {tagline} | {location}
                </p>
            </div>
            <div className="flex w-full gap-7 text-[12px] leading-[15px] min-[900px]:w-auto min-[900px]:text-[8px] min-[900px]:leading-[10px]">
                <div className="flex min-w-0 flex-1 flex-col items-start gap-2 min-[900px]:w-[140px] min-[900px]:flex-none min-[900px]:gap-1">
                    <a
                        href={portfolio.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold"
                    >
                        {portfolio.label}
                    </a>
                    <a
                        href={linkedIn.href}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {linkedIn.label}
                    </a>
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-start gap-2 min-[900px]:w-[140px] min-[900px]:flex-none min-[900px]:gap-1">
                    <p>{phone}</p>
                    <a href={email.href}>{email.label}</a>
                </div>
            </div>
        </header>
    );
}
