// Copied from src/components/ui/ScrollButtons.tsx so /bland stays
// self-contained (it imports nothing from the rest of the site). Used by
// CardRow, on each card section's subtitle line.
//
// The two chevron buttons on a card row's heading (Figma "scroll-buttons",
// 1698:41811). They move the row one card at a time; CardStrip owns the row
// and tells these whether each direction can still move.
//
// Look, from Figma: 24×24 buttons 4px apart, 4px corners smoothed like the
// cards (squircle-4), a 16px chevron with a 1px stroke. Black (textPrimary)
// when the button can move the row, grey (textSecondaryPage) when it can't.
// #e8e8e8 fill on hover, enabled buttons only, no fade.
//
// Hidden on touch screens (pointer-fine: shows only with a mouse or trackpad),
// where swiping the row is natural and 24px is too small to tap comfortably.
//
// A button that can't move is aria-disabled rather than disabled: a real
// `disabled` would throw keyboard focus back to the page the moment the last
// card is reached. Clicks on it just do nothing.

const CHEVRON_LEFT = "M10 12L6 8L10 4";
const CHEVRON_RIGHT = "M6 12L10 8L6 4"; // the left path mirrored

function ScrollButton({
    label,
    path,
    enabled,
    onClick,
    controls,
}: {
    label: string;
    path: string;
    enabled: boolean;
    onClick: () => void;
    controls: string;
}) {
    return (
        <button
            type="button"
            aria-label={label}
            aria-controls={controls}
            aria-disabled={!enabled}
            onClick={enabled ? onClick : undefined}
            className={`grid size-6 place-items-center squircle-4 ${
                enabled
                    ? "text-textPrimary hover:bg-[#e8e8e8]"
                    : "cursor-default text-textSecondaryPage"
            }`}
        >
            <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
            >
                <path
                    d={path}
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </button>
    );
}

export default function ScrollButtons({
    canPrev,
    canNext,
    onPrev,
    onNext,
    controls,
}: {
    canPrev: boolean;
    canNext: boolean;
    onPrev: () => void;
    onNext: () => void;
    controls: string;
}) {
    return (
        <div className="hidden shrink-0 gap-1 pointer-fine:flex">
            <ScrollButton
                label="Previous"
                path={CHEVRON_LEFT}
                enabled={canPrev}
                onClick={onPrev}
                controls={controls}
            />
            <ScrollButton
                label="Next"
                path={CHEVRON_RIGHT}
                enabled={canNext}
                onClick={onNext}
                controls={controls}
            />
        </div>
    );
}
