import { heroIntro, heroTagline, stats } from "@/lib/content";
import Stat from "@/components/ui/Stat";
import DisplayHeading from "@/components/ui/DisplayHeading";

// Figma 1519:113989: tagline + intro, then the stats row, straight on the
// grey page (no white box or dashed rails since the 2026 home refresh).
export default function Hero() {
    return (
        <section className="flex w-full flex-col items-start gap-10">
            <div className="flex w-full flex-col items-start gap-6 px-6">
                <DisplayHeading>{heroTagline}</DisplayHeading>
                <p className="w-full text-[16px] leading-[22px] text-textPrimary">
                    {heroIntro[0]}{" "}
                    <br className="max-[599px]:hidden" />
                    {heroIntro[1]}
                </p>
            </div>

            {/* First stat is a fixed 200px; the other two share the rest.
                Below 600px they stack. */}
            <div className="flex w-full flex-col items-start gap-6 px-6 min-[600px]:flex-row min-[600px]:gap-0">
                {stats.map((stat, index) => (
                    <Stat
                        key={stat.label}
                        label={stat.label}
                        value={stat.value}
                        className={
                            index === 0
                                ? "w-full min-[600px]:w-[200px] min-[600px]:shrink-0"
                                : "w-full min-[600px]:min-w-0 min-[600px]:flex-1"
                        }
                    />
                ))}
            </div>
        </section>
    );
}
