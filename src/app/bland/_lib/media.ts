// Copied from lib/experiments.ts (experimentKind) so /bland stays
// self-contained: mp4 / webm play as a muted looping <video>; everything else
// (webp, png, gif…) is an <img>.
export function mediaKind(src: string): "image" | "video" {
    return /\.(mp4|webm)$/i.test(src) ? "video" : "image";
}
