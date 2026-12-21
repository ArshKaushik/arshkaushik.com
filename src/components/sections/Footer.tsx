import { footerText } from "@/lib/content";

export default function Footer() {
    return (
        <footer className="flex w-full items-start px-6">
            <p className="text-[14px] leading-[17px] text-textSecondaryPage">{footerText}</p>
        </footer>
    );
}
