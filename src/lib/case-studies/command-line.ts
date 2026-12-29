import type { CaseStudy } from "./types";
import { companyContext } from "./shared";

export const commandLine: CaseStudy = {
    slug: "command-line",
    title: "Command line to control room",
    subtitle:
        "Turned CLI-only agent management into one visual interface — upgrades, rollbacks, and health monitoring at a glance, with instant outage alerts. Human errors fell 80%.",
    thumbnail: "/thumbnails/commandLine.webp",
    meta: [
        {
            label: "Role",
            value: "Lead designer & engineer — product designer on version management, experience engineer on the agent health dashboard (designed and developed with agentic AI)",
        },
        {
            label: "Teams",
            value: "Data Integration (version management) + Data Configuration (agent health dashboard)",
        },
        {
            label: "Timeline",
            value: "2.5mo version-management (design) · 1mo dashboard (design + development)",
        },
        {
            label: "Stack",
            value: "Figma · VS Code · Copilot · Claude Code · Next.js · Shadcn · Tailwind",
        },
    ],
    context: companyContext,
    problem:
        "Data stewards managed data agents entirely from the command line — upgrading and rolling back versions by hand. Seeing what a change would affect meant a long chain of commands; knowing whether an agent was even online meant hunting through the CLI or digging into its history on screen. The commands were long and easy to fat-finger.",
    realProblem:
        'Two teams, one root cause: the CLI made routine, high-stakes work — version changes on live agents — both blind and error-prone. Back-end command logs showed people repeatedly mistyping the lengthy commands and burning time just to answer "what depends on this?" The fix wasn\'t a better command. It was making the system\'s state visible.',
    whatIDid: [
        {
            lead: "Combined two separate efforts",
            body: "version management (Data Integration) and an agent health dashboard (Data Configuration) — into one coherent control surface.",
            asset: "/csAssets/commandLine/whatIDid/combined-two-separate-efforts.webp",
        },
        {
            lead: "Designed the version-management experience",
            body: "upgrades, rollbacks, and a clear view of dependencies and downstream impact that the CLI kept hidden.",
            asset: "/csAssets/commandLine/whatIDid/version-management-experience.webp",
        },
        {
            lead: "Designed and developed the health dashboard",
            body: "agentically, in code — so stewards get status, history, and instant outage alerts at a glance instead of querying for them.",
            asset: "/csAssets/commandLine/whatIDid/health-dashboard.webp",
        },
        {
            lead: "Climbed into the back end with the engineers",
            body: "to learn how versioning actually works — affected files, dependencies, failure modes — so the UI reflected real system behavior, not a designer's guess.",
            asset: "/csAssets/commandLine/whatIDid/climb-into-back-end.webp",
        },
        {
            lead: "Pushed for new interaction patterns",
            body: "over the familiar table layout, making the case to PM and engineering for why they served users better.",
            asset: "/csAssets/commandLine/whatIDid/new-interaction-patterns.webp",
        },
    ],
    impact: [
        {
            lead: "80% fewer task errors in internal testing",
            body: "validated with support engineers and fresh-eyes back-end engineers. (Production rollout was paused by a company-wide stack migration.)",
            asset: "/csAssets/commandLine/impact/fewer-task-errors.webp",
        },
        {
            lead: "Dependency impact that took a chain of CLI commands to uncover became visible at a glance.",
            body: "",
            asset: "/csAssets/commandLine/impact/dependency-impact.webp",
        },
        {
            lead: "Customers, shown the work via support engineers, expected a large cut",
            body: "in the time spent managing and monitoring agents.",
            asset: "/csAssets/commandLine/impact/large-cut-in-time-spent.webp",
        },
    ],
    hardestCall:
        "Two fronts. Convincing the PM and engineers to leave the familiar table-style interface for new interaction patterns took repeated discussion and a clear UX rationale. Harder still was the technical climb: to design version management honestly, I had to understand how it actually works under the hood — which files change, what dependencies break, how the process runs — sitting with engineers until the system model was mine, not theirs. That depth is exactly what let me build the dashboard rather than just mock it.",
    addons: [
        {
            after: "hero",
            kind: "video",
            src: "/csAssets/commandLine/addon-assets/versionManagement/demo/video.mp4",
            poster: "/csAssets/commandLine/addon-assets/versionManagement/demo/poster.webp",
            loopDelayMs: 2000,
            alt: "Version management demo: updating a data agent from the Agents table, with its dependent services shown before the update.",
        },
        {
            after: "realProblem",
            kind: "video",
            src: "/csAssets/commandLine/addon-assets/versionManagement/designEvolution/video.mp4",
            poster: "/csAssets/commandLine/addon-assets/versionManagement/designEvolution/poster.webp",
            loopDelayMs: 2000,
            alt: "How the version management design evolved, ending on the update dialog with its dependent services and impact analysis.",
        },
    ],
};
