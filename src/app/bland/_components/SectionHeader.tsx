// Title + subtitle at the top of sections 2–7. Styled in phase 2.
export default function SectionHeader({
    title,
    subtitle,
}: {
    title: string;
    subtitle: string;
}) {
    return (
        <header>
            <h2>{title}</h2>
            <p>{subtitle}</p>
        </header>
    );
}
