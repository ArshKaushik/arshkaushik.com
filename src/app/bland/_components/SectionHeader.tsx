// Title + subtitle at the top of sections 2–7 (Figma "header": 24px padding,
// 12px gap, 32px title, 16px grey subtitle).
export default function SectionHeader({
    title,
    subtitle,
}: {
    title: string;
    subtitle: string;
}) {
    return (
        <header className="flex w-full flex-col items-start gap-3 p-6">
            <h2 className="text-[32px] text-textPrimary">{title}</h2>
            <p className="text-[16px] text-textSecondaryPage">{subtitle}</p>
        </header>
    );
}
