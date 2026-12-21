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
        // scroll={false}: on a soft navigation Next.js scrolls the new
        // content into view. The case study opens as a `position: fixed`
        // overlay, which Next skips, so it scrolled the next element in
        // the page instead — its hidden route announcer at the very bottom —
        // dragging the home page behind the overlay to its end (and back up
        // on close). The overlay needs no scrolling, so turn it off here.
        //
        // Figma 1540:144093. A rounded white panel with no padding of its
        // own: title + description in a 24px-padded header, then the
        // thumbnail edge to edge underneath. The thumbnails are exported from
        // Figma at the card's shape (820:473, at 4x) with their white fill
        // baked in, no rounding or border of their own, so the image just
        // fills the width at that ratio. That makes the card 127 + 473 = 600px tall at 820,
        // and a little shorter as the card narrows, never cropping the image.
        //
        // The border lives on an ::after laid over everything, like Figma's
        // inside stroke, so it doesn't take space and the image runs under it
        // at the full 820px. squircle-12 = smoothed corners (globals.css);
        // overflow-hidden clips the image to the same shape.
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
            scroll={false}
            className="relative flex w-full flex-col items-start overflow-hidden squircle-12 bg-surface transition-opacity after:pointer-events-none after:absolute after:inset-0 after:squircle-12 after:border after:border-border after:content-[''] focus-visible:z-10 active:opacity-70 min-[900px]:w-[min(820px,calc(600px_+_round((100cqw_-_600px)/2,1px)))]"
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
                        className="block size-full"
                    />
                )}
            </div>
        </Link>
    );
}
