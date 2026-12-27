import type {
    CaseStudy,
    CaseStudyPoint,
    CaseStudySection,
} from "@/lib/case-studies";
import AddonAsset from "@/components/case-study/AddonAsset";
import DisplayHeading from "@/components/ui/DisplayHeading";
import CardStrip from "@/components/ui/CardStrip";

const renderInline = (s: string): React.ReactNode => {
    const stripEmphasis = (t: string) =>
        t.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1");

    // Matches [visible text](url) — the standard markdown link form. The two
    // parenthesised groups are the capture groups, pulled out as `text` and
    // `url` below. The /g flag is load-bearing: .exec() on a GLOBAL regex is
    // stateful, resuming each call from the regex object's own lastIndex, and
    // that is what lets the loop below walk every link in one pass rather than
    // matching the first one forever.
    const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
    const nodes: React.ReactNode[] = [];
    // Index of the first character not yet pushed into `nodes`. Whatever sits
    // between `cursor` and the next match is plain text.
    let cursor = 0;
    let key = 0;
    let match: RegExpExecArray | null;

    while ((match = linkPattern.exec(s)) !== null) {
        // Plain (emphasis-stripped) text sitting before this link.
        if (match.index > cursor) {
            nodes.push(stripEmphasis(s.slice(cursor, match.index)));
        }
        const [, text, url] = match;
        nodes.push(
            <a
                key={key++}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors duration-[520ms] ease-spring-gentle hover:text-textPrimary motion-reduce:transition-none"
            >
                {text}
            </a>,
        );
        cursor = match.index + match[0].length;
    }
    // Remaining text after the last link (or the whole string if there were none).
    if (cursor < s.length) nodes.push(stripEmphasis(s.slice(cursor)));

    // Collapse the common no-link case back to a single text node.
    return nodes.length === 1 ? nodes[0] : nodes;
};

// The case study page's content (Figma 1573:159322), inside PageColumn's
// 600px column. Text blocks are inset 24px (px-6) like the rest of the
// column; the card strips start at the column's edge and run out past it.
// 40px between blocks. Body copy on the grey page is textSecondaryPage; copy
// inside the white cards is textSecondarySurface, as on the home cards.
//
// Add-on assets (types.ts) go below the section they name: addonsAfter(x)
// sits after each section and renders that section's add-ons, if any, in
// list order. They get the same 40px gap as everything else in the article.
// The ones right after the hero are likely on screen as the page opens, so
// they load straight away (priority) instead of lazily.
export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
    const addonsAfter = (section: CaseStudySection) =>
        study.addons
            ?.filter((addon) => addon.after === section)
            .map((addon, i) => (
                <AddonAsset
                    key={`${section}-${i}`}
                    addon={addon}
                    priority={section === "hero"}
                />
            ));

    return (
        <article className="flex w-full flex-col items-start gap-10">
            {/* Hero: title + summary, then the details rows. */}
            <div className="flex w-full flex-col gap-5">
                <div className="flex w-full flex-col gap-5 px-6">
                    <DisplayHeading>{study.title}</DisplayHeading>
                    <p className="text-[16px] leading-[22px] text-textPrimary">
                        {renderInline(study.subtitle)}
                    </p>
                </div>

                {/* A <dl> description list rather than divs: <dt> is the term
                    (Role, Team, Timeline) and <dd> its value, so screen readers
                    hear each value as belonging to its label. Below 600px each
                    label sits above its value (8px apart); from 600px they sit
                    side by side. */}
                <dl className="flex w-full flex-col gap-4 px-6 case-study-body">
                    {study.meta.map((row) => (
                        <div key={row.label} className="flex w-full flex-col gap-2 min-[600px]:flex-row min-[600px]:gap-3">
                            <dt className="shrink-0 text-textPrimary min-[600px]:w-[100px]">
                                {renderInline(row.label)}
                            </dt>
                            <dd className="min-w-0 flex-1 text-textSecondaryPage">
                                {renderInline(row.value)}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
            {addonsAfter("hero")}

            {/* Company / context paragraph (same across studies). */}
            <p className="w-full px-6 text-[12px] leading-[16px] text-textSecondaryPage">
                {renderInline(study.context)}
            </p>
            {addonsAfter("context")}

            <Section heading="The Problem">
                <Body>{study.problem}</Body>
            </Section>
            {addonsAfter("problem")}

            <Section heading="The Real Problem">
                <Body>{study.realProblem}</Body>
            </Section>
            {addonsAfter("realProblem")}

            <PointsSection heading="What I did" points={study.whatIDid} />
            {addonsAfter("whatIDid")}

            <PointsSection heading="Impact" points={study.impact} />
            {addonsAfter("impact")}

            <Section heading="The Hardest Call">
                <Body>{study.hardestCall}</Body>
            </Section>
            {addonsAfter("hardestCall")}
        </article>
    );
}

// A text section: 20px heading, 8px, then its copy. Inset 24px.
function Section({
    heading,
    children,
}: {
    heading: string;
    children: React.ReactNode;
}) {
    return (
        <section className="flex w-full flex-col gap-2 px-6">
            <h2 className="text-[20px] text-textPrimary">{heading}</h2>
            {children}
        </section>
    );
}

function Body({ children }: { children: string }) {
    return (
        <p className="case-study-body text-textSecondaryPage">
            {renderInline(children)}
        </p>
    );
}

// A point as plain text (lead in black, body in grey), for sections whose
// visuals don't exist yet.
function Point({ point }: { point: CaseStudyPoint }) {
    return (
        <p className="case-study-body text-textSecondaryPage">
            <span className="text-textPrimary">{renderInline(point.lead)}</span>
            {point.body ? <> {renderInline(point.body)}</> : null}
        </p>
    );
}

// "What I did" / "Impact": the only two sections whose points can carry a
// visual.
//
// All-or-nothing: cards only when EVERY point has an asset. A half-converted
// section (cards next to bare paragraphs) reads as broken, and the studies
// whose assets don't exist yet keep a plain text list. They switch to cards
// on their own the moment their data file lists the assets.
function PointsSection({
    heading,
    points,
}: {
    heading: string;
    points: CaseStudyPoint[];
}) {
    const asCards = points.length > 0 && points.every((p) => p.asset);

    if (!asCards) {
        return (
            <Section heading={heading}>
                {points.map((point) => (
                    <Point key={point.lead} point={point} />
                ))}
            </Section>
        );
    }

    // Cards: the heading (inset like the other sections, with the row's
    // scroll buttons), 16px, then the strip. CardStrip draws both.
    return (
        <section className="flex w-full flex-col gap-4">
            <CardStrip heading={heading}>
                {points.map((point) => (
                    <PointCard key={point.lead} point={point} />
                ))}
            </CardStrip>
        </section>
    );
}

// A point as a card (Figma "card1"): 480×560, text at the top in a 24px-padded
// block, the visual edge to edge along the bottom (480×400). card-surface
// (globals.css) gives the white fill, the #eee edge, the smoothed 12px corners
// and the clip, the same as the home cards.
//
// Below 640px the card narrows to the screen minus 80px (so the next card
// peeks in, showing the row scrolls), drops the fixed height, and its height
// follows the text. The visual keeps Figma's 480:400 shape at every width.
// snap-start + snap-always: each card stops on the column's left edge, and a
// fast swipe still stops at the next card instead of flying past several.
function PointCard({ point }: { point: CaseStudyPoint }) {
    return (
        <div className="card-surface flex w-[min(480px,calc(100vw-80px))] shrink-0 snap-start snap-always flex-col justify-between min-[640px]:h-[560px]">
            <p className="p-6 case-study-body text-textSecondarySurface">
                <span className="text-textPrimary">
                    {renderInline(point.lead)}
                </span>
                {point.body ? <> {renderInline(point.body)}</> : null}
            </p>

            {/* The current csAssets are 1086×900, close to the 480:400 slot,
                so object-cover trims only a few pixels. Deliberately a plain
                <img>, not next/image: the optimizer is a resampler we don't
                control, and sharp is a devDependency so it isn't available at
                runtime anyway. Lazy because these sit well below the fold. */}
            <div className="aspect-[480/400] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
                <img
                    src={point.asset}
                    alt={point.assetAlt ?? ""}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="block size-full object-cover"
                />
            </div>
        </div>
    );
}
