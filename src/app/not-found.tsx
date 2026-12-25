import Link from "next/link";

export default function NotFound() {
    // snap-gutter-r: the same phantom right gutter as PageColumn, so the card
    // stays centered on the content column rather than the whole area.
    return (
        <div className="flex w-full min-w-0 items-start snap-gutter-r">
            <main className="flex min-h-screen w-full flex-col items-center justify-center p-6">
                {/* card-surface (globals.css): the same white card, #eee edge
                    and 12px smoothed corners as the case-study cards. */}
                <div className="card-surface flex flex-col items-center gap-4 px-12 py-10 text-center">
                    <h1 className="font-serif text-[40px] font-normal text-textPrimary">
                        404
                    </h1>
                    <p className="text-[14px] text-textSecondarySurface">
                        This page doesn&apos;t exist.
                    </p>
                    <Link
                        href="/"
                        className="text-[14px] text-textPrimary underline underline-offset-2 transition-colors hover:text-textSecondarySurface"
                    >
                        Back home
                    </Link>
                </div>
            </main>
        </div>
    );
}
