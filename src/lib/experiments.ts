// Everything shown on the Experiments page (/experiments), one entry per card.
// The array order is the grid order: first entry = top-left card.
//
// To add an experiment:
//   1. Drop the file into public/experiments/ (webp, png, gif, mp4 or webm).
//   2. Add an entry below. `src` is the path from public/, so a file at
//      public/experiments/spring-menu.mp4 is "/experiments/spring-menu.mp4".
//      `alt` describes what the asset shows, for screen readers.
//   3. Optional: `cardColor` sets that card's background, for an asset that
//      looks better on something other than white. Any CSS colour works
//      ("#0F0F0F", "rgb(…)"…). Leave it out and the card is white (the
//      `surface` token, #FFFFFF), like the rest of the site's cards.
//
// Whether a card renders an image or a video comes from the file extension
// (see experimentKind below), so there's nothing else to fill in.
//
// While this list is empty the page shows Figma's six empty placeholder cards.

export type Experiment = {
    src: string;
    alt: string;
    // The `?` makes it optional: entries without it are still valid.
    cardColor?: string;
};

export const experiments: Experiment[] = [
    { src: "/experiments/exp11.png", alt: "exp11" },
    { src: "/experiments/exp22.png", alt: "exp22" },
    { src: "/experiments/exp33.png", alt: "exp33" },
    { src: "/experiments/exp44.png", alt: "exp44" },
    { src: "/experiments/exp55.png", alt: "exp55" }
];

// mp4 / webm play as a muted looping <video>; everything else (webp, png,
// gif…) is an <img>. GIFs animate on their own as images, though a video of
// the same clip is usually many times lighter.
export function experimentKind(src: string): "image" | "video" {
    return /\.(mp4|webm)$/i.test(src) ? "video" : "image";
}
