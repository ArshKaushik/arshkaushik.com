// The page's 600px text column, centred. <main> itself is full width so the
// card rows can run past this column to the screen's right edge (a scroll
// container clips at its own edges, so a row inside a 600px box could never
// reach the screen edge). Everything that isn't a card row sits in a Column.
export default function Column({ children }: { children: React.ReactNode }) {
    return <div className="mx-auto w-full max-w-[600px]">{children}</div>;
}
