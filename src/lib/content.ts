export const identity = {
    name: "Arsh Kaushik",
    role: "Product Designer",
};

export const siteUrl = "https://arshkaushik.com";

export const location = {
    city: "New York",
    region: "NY",
    country: "US",
};

export const professionalSince = 2021;

export const yearsOfExperience = (() => {
    const now = new Date();
    return (
        now.getUTCFullYear() - professionalSince - (now.getUTCMonth() < 5 ? 1 : 0)
    );
})();

export const experienceSummary = `${yearsOfExperience}+ years of experience`;

export const education: {
    degree: string;
    field: string;
    institution: string;
    location: { city?: string; region?: string; country: string };
}[] = [ // Reverse chronological order
    {
        degree: "Master of Science",
        field: "Information Experience Design",
        institution: "Pratt Institute",
        location: { city: "New York", region: "NY", country: "US" },
    },
    {
        degree: "Bachelor of Technology",
        field: "Computer Science (Data Science and Artificial Intelligence)",
        institution: "SRM University",
        location: { country: "IN" },
    },
];

export const navLinks: { label: string; href: string }[] = [
    { label: "Resume", href: "/resume" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/arshkaushik21/" },
    { label: "Twitter / X", href: "https://x.com/ArshKaushik21" },
    { label: "GitHub", href: "https://github.com/ArshKaushik" },
    { label: "Email", href: "mailto:arshkaushik21@gmail.com" },
];

export const pageNavLinks: { label: string; href: string }[] = [
    { label: "Index", href: "/" },
    { label: "Experiments", href: "/experiments" },
    { label: "About", href: "/about" },
];

export const heroTagline =
    "Solving the problem behind the stated problem through design & engineering";

// Two lines, as Figma breaks it; Hero puts a line break between them from
// 600px up and lets phones wrap naturally.
export const heroIntro = [
    "From figuring out what to build and why, to bringing it into production,",
    "I focus on simplicity, practicality, and craft.",
];

export const stats: { label: string; value: string }[] = [
    { label: "Based in", value: "New York City" },
    { label: "Experience", value: `${yearsOfExperience}+ years` },
    { label: "Previously", value: "Precisely, Zomato" },
];

export const footerText = "© 2026";

// The footer's "v2.0 • 29th Dec, 2026". Both are updated by the AI agent on
// every push to origin (see AGENTS.md): the version from the branch name, the
// date as the day of the push, written YYYY-MM-DD (Footer formats it).
export const siteVersion = "v2.0";
export const lastUpdated = "2026-12-29";
