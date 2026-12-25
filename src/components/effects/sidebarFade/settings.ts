// Values for the sidebar fade (sidebarFade.tsx). Tweak here.

// The sidebar's grey fill, as [position across its width in %, strength 0–1].
// Figma's fade: solid to 17.06%, then a straight fade that would reach clear
// at 90.44%. Only its tail is changed: from 75% the last bit of grey tapers
// off along a curve to clear at the right edge, instead of stopping dead at
// 90.44%, which showed as a line over dark visuals.
export const SIDEBAR_FILL: [number, number][] = [
    [17.06, 1],
    [75, 0.21],
    [77.5, 0.177],
    [80, 0.145],
    [82.5, 0.115],
    [85, 0.087],
    [87.5, 0.063],
    [90, 0.041],
    [92.5, 0.024],
    [95, 0.011],
    [97.5, 0.003],
    [100, 0],
];

// Blur: Figma's progressive background blur, 8 on the left edge to 0 on the
// right. Figma's 8 ≈ CSS blur(4px) (Figma's value is about 2× CSS's).
export const SIDEBAR_BLUR_PX = 4;

// CSS can't vary blur strength, so one blur layer is faded out by this mask
// instead: black = full blur, transparent = none.
export const SIDEBAR_BLUR_MASK = "linear-gradient(to right, black, transparent)";
