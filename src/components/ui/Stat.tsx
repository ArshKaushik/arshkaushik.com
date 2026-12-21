export default function Stat({
    label,
    value,
    className = "",
}: {
    label: string;
    value: string;
    className?: string;
}) {
    return (
        <div className={`flex flex-col items-start gap-2 ${className}`}>
            <p className="text-[12px] leading-[15px] text-textSecondaryPage">{label}</p>
            <p className="text-[16px] leading-[20px] text-textPrimary">{value}</p>
        </div>
    );
}
