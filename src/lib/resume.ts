// Résumé page copy, verbatim from Figma (1071:73999).

export type ResumeLink = { label: string; href: string };

export type ResumePoint = {
    lead?: string; // Bold opener, e.g. "American Express" (the component adds the ":")
    body: string;
};

export type ResumeRole = {
    company: string;
    title: string;
    dates: string;
    location: string; // Shown after the dates (the component adds the " | ")
    points: ResumePoint[];
};

export type ResumeEducation = {
    institution: string;
    dates?: string;
    location: string;
    program: string[]; // One entry per line
};

export type ResumeSkillGroup = { label: string; items: string[] };

export const resumeHeader: {
    name: string;
    tagline: string;
    location: string;
    portfolio: ResumeLink;
    linkedIn: ResumeLink;
    phone: string;
    email: ResumeLink;
} = {
    name: "Arsh Kaushik",
    tagline: "Evidence-driven Product Designer",
    location: "New York, NY",
    portfolio: {
        label: "arshkaushik.com",
        href: "https://arshkaushik.com/?utm_source=desumev1&utm_medium=pdf",
    },
    linkedIn: {
        label: "linkedin/arshkaushik21",
        href: "https://www.linkedin.com/in/arshkaushik21/",
    },
    phone: "+1 (669) 251-4609",
    email: {
        label: "arshkaushik21@gmail.com",
        href: "mailto:arshkaushik21@gmail.com",
    },
};

export const resumeSectionHeadings = {
    experience: "Experience",
    education: "Education",
    skills: "Skills",
};

export const resumeExperience: ResumeRole[] = [
    // Reverse chronological order
    {
        company: "Pratt DX Center",
        title: "Product Design Consultant",
        dates: "Aug 2025 - Present",
        location: "New York, NY",
        points: [
            {
                lead: "American Express",
                body: "Led ethnographic research and developed 8 Gen Z workplace experience recommendations for Amex's new headquarters at 2 WTC, by synthesizing 7 interviews, 30 diary study entries, and 15 research papers.",
            },
            {
                lead: "Wikimedia Foundation",
                body: "Identified 100+ accessibility issues in Wikipedia's iOS Liquid Glass redesign by leading a team audit using disability personas, with findings incorporated into Wikimedia's design roadmap.",
            },
            {
                lead: "United Nations",
                body: "Identified friction in the United Nations Digital Library's advanced-search experience through eye-tracking studies and system usability scale analysis, informing search and discovery improvements.",
            },
            {
                lead: "MedLaunch Concept",
                body: "Led user research and design to identify friction points in a survey orchestration platform for hospitals across USA, delivering findings that informed the redesign roadmap.",
            },
        ],
    },
    {
        company: "Precisely",
        title: "Product Designer & Engineer",
        dates: "April 2024 - July 2025",
        location: "India",
        points: [
            {
                body: "Co-led a code-first design system initiative that reduced design-to-ship time by ~30%, transitioning from traditional Figma handoffs to direct implementation using Copilot, Claude Code, React, Tailwind, and shadcn/ui.",
            },
            {
                body: "Reduced service-agent upgrade and rollback errors by 80% by designing version management and dependency monitoring interfaces to replace CLI-based workflows for Data Stewards.",
            },
            {
                body: "Reduced support tickets by 50% across 3 shipped features by leading contextual inquiry and end-to-end redesign of data-source configuration and monitoring workflows.",
            },
            {
                body: "Established reusable data-connector setup templates, reducing designers' workload by 70% and UI engineers' by 50% while streamlining design-development workflows.",
            },
        ],
    },
    {
        company: "DWA",
        title: "Product Designer",
        dates: "April 2023  - April 2024",
        location: "Remote",
        points: [
            {
                body: "Drove UX strategy and established design-development workflows for a YC-backed fintech startup, streamlining feature rollouts and targeting a 40% reduction in revision cycles.",
            },
            {
                body: "Shaped UX and AI product strategy for early-stage startups by refining UX processes and fostering design-first practices, including work with one startup that secured $10K in seed funding.",
            },
        ],
    },
    {
        company: "Newton School",
        title: "Product Design Intern",
        dates: "Jan - March 2023",
        location: "India",
        points: [
            {
                body: "Reduced average lecture browsing time by 67% (55 to 18 seconds) and support queries by 50% by redesigning the lecture repository around student interaction patterns and addressing course piracy.",
            },
            {
                body: "Designed 130+ Prism icons for the Gravity design system to improve context-specific visual clarity for students in tier-2 and tier-3 cities.",
            },
            {
                body: "Led the art direction for the Goa Bootcamp launch interaction, unveiled by the Chief Minister before 5,000 attendees.",
            },
        ],
    },
    {
        company: "Scaler",
        title: "Product Design Intern",
        dates: "Feb - May 2022",
        location: "India",
        points: [
            {
                body: "Reduced entrance-test drop-off from 80% to 25% by validating usability issues with CX and growth teams and redesigning the flow to reduce interaction costs.",
            },
            {
                body: "Increased program admission queries by 18% by auditing information architecture and visual coherence, then redesigning reusable design-system components across USA and India landing pages.",
            },
        ],
    },
    {
        company: "Zomato",
        title: "Product Design Intern",
        dates: "Sep 2021 - Jan 2022",
        location: "India",
        points: [
            {
                body: "Generated $80K in additional monthly revenue, reduced cancellations by 31.8%, and increased membership conversion by 40% by redesigning booking and post-booking experiences.",
            },
            {
                body: "Reduced onboarding drop-off from 60% to 20% and increased user acquisition by 27% by introducing a consistent visual language and conversational UX to streamline sign-ups.",
            },
        ],
    },
];

export const resumeEducation: ResumeEducation[] = [
    // Reverse chronological order
    {
        institution: "Pratt Institute",
        dates: "Expected May 2027",
        location: "New York, NY",
        program: ["M.S. in Information Experience Design"],
    },
    {
        institution: "SRM University",
        location: "India",
        program: [
            "B.Tech. in Computer Science & Engineering",
            "Specialization in Data Science & Artificial Intelligence",
        ],
    },
];

export const resumeSkills: ResumeSkillGroup[] = [
    {
        label: "Design",
        items: [
            "Product Thinking",
            "Interaction Design",
            "Information Architecture",
            "Human-AI Interaction Design",
            "Design Systems",
            "Visual Design",
            "Rapid Prototyping",
            "UX Writing",
            "Accessibility Design",
            "Motion Design",
            "Strategic Design",
        ],
    },
    {
        label: "Research",
        items: [
            "User Research",
            "Competitor Analysis",
            "Ethnographic Research",
            "UX Audits",
            "Usability Testing",
            "Journey Mapping",
            "Eye-tracking study",
            "Mixed-Methods Research",
            "Contextual Inquiry",
            "A/B Testing",
        ],
    },
    {
        label: "Technical",
        items: [
            "HTML",
            "CSS/SCSS",
            "Python",
            "shadcn/ui",
            "React",
            "Next.js",
            "JavaScript",
            "Git/GitHub",
            "Tailwind CSS",
            "TypeScript",
            "MCP",
        ],
    },
];
