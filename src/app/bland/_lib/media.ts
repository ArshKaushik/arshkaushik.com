import type { Visual } from "../_content/types";

// Copied from lib/experiments.ts (experimentKind) so /bland stays
// self-contained: mp4 / webm play as a muted looping <video>; everything else
// (webp, png, gif…) is an <img>.
export function mediaKind(src: string): "image" | "video" {
    return /\.(mp4|webm)$/i.test(src) ? "video" : "image";
}

// One image exported at three sizes, kept in a section folder as
// 1x/<name>.webp, 2x/<name>.webp and 3x/<name>.webp. E.g.
// imageSet("what-id-own", "frontend-polish", "…") points at
// public/bland/what-id-own/{1x,2x,3x}/frontend-polish.webp.
export function imageSet(section: string, name: string, alt: string): Visual {
    const at = (scale: string) => `/bland/${section}/${scale}/${name}.webp`;
    return { src: at("1x"), src2x: at("2x"), src3x: at("3x"), alt };
}

// Numbered frames for a card that plays like a GIF: <name>-1 to <name>-<count>
// in a subfolder of each size folder. E.g.
// imageSequence("bonuses", "blt", "brand-level-thinking", 6, "") points at
// public/bland/bonuses/{1x,2x,3x}/blt/brand-level-thinking-1.webp … -6.webp.
export function imageSequence(
    section: string,
    folder: string,
    name: string,
    count: number,
    alt: string,
): Visual[] {
    return Array.from({ length: count }, (_, i) =>
        imageSet(section, `${folder}/${name}-${i + 1}`, alt),
    );
}
