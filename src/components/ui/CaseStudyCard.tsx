import Link from "next/link";

export default function CaseStudyCard({
    slug,
    title,
    description,
    thumbnail,
    isFirst = false,
}: {
    slug: string;
    title: string;
    description: string;
    thumbnail?: string;
    isFirst?: boolean;
}) {
    return (
        // Figma 1540:144093. A rounded white panel with no padding of its
        // own: title + description in a 24px-padded header, then the
        // thumbnail edge to edge underneath. The thumbnails are exported from
        // Figma at the card's shape (820:473, at 4x) with their white fill
        // baked in, no rounding or border of their own, so the image just
        // fills the width at that ratio. That makes the card 127 + 473 = 600px tall at 820,
        // and a little shorter as the card narrows, never cropping the image.
        //
        // card-surface (globals.css) is the white fill, the #eee edge drawn as
        // an inside outline (no space taken, so the image runs under it at the
        // full 820px), the smoothed 12px corners and the clip.
        //
        // Width from 900px up: the card starts at the column's left edge and
        // reaches into the right margin, as far as the column's own left
        // margin (so it never crosses the phantom gutter), capped at 820px.
        // 100cqw is the space the column is centered in (PageColumn's
        // @container); (100cqw - 600px) / 2 is the column's left margin,
        // rounded the same way snap-center-x rounds it. 600px at a 900–1000px
        // window, 820px at 1440.
        <Link
            href={`/work/${slug}`}
            // The whole card is a link, and browsers let you drag links,
            // which would carry the thumbnail along. Cmd/middle-click still
            // open it in a new tab.
            draggable={false}
            className="card-surface relative flex w-full flex-col items-start transition-opacity focus-visible:z-10 active:opacity-70 min-[900px]:w-[min(820px,calc(600px_+_round((100cqw_-_600px)/2,1px)))]"
        >
            <div className="flex w-full max-w-[600px] flex-col items-start gap-2 p-6">
                <h3 className="w-full font-serif text-[24px] leading-[31px] text-textPrimary">
                    {title}
                </h3>
                <p className="w-full text-[14px] leading-[20px] text-textSecondarySurface">
                    {description}
                </p>
            </div>

            <div className="aspect-[820/473] w-full">
                {thumbnail && (
                    // eslint-disable-next-line @next/next/no-img-element -- next/image is the resampler I removed; sharp is a devDependency so it isn't available at runtime anyway
                    <img
                        src={thumbnail}
                        alt=""
                        loading={isFirst ? "eager" : "lazy"}
                        fetchPriority={isFirst ? "high" : "auto"}
                        decoding="async"
                        draggable={false}
                        className="block size-full"
                    />
                )}
            </div>
        </Link>
    );
}
