// Title + subtitle at the top of sections 2–7 (Figma "header": 24px padding,
// 12px gap, 32px title, 16px grey subtitle).
// aside: optional, sits at the end of the subtitle's line (the card sections'
// chevron buttons, see CardRow), bottom-aligned so it stays beside the
// subtitle's last line, closest to the cards, when the subtitle wraps.
export default function SectionHeader({
    title,
    subtitle,
    aside,
}: {
    title: string;
    subtitle: string;
    aside?: React.ReactNode;
}) {
    return (
        <header className="flex w-full flex-col items-start gap-3 p-6">
            <h2 className="text-[32px] text-textPrimary">{title}</h2>
            <div className="flex w-full items-end justify-between gap-4">
                <p className="min-w-0 text-[16px] text-textSecondaryPage">
                    {subtitle}
                </p>
                {aside}
            </div>
        </header>
    );
}
