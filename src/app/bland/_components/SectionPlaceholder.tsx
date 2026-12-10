import Column from "./Column";

// Phase 1 only: marks where a section will go, so /bland shows the page's
// order before anything is designed. Delete this file once every section is
// built.
export default function SectionPlaceholder({ name }: { name: string }) {
    return (
        <Column>
            <div className="w-full border border-dashed border-stroke p-6 text-[14px] text-textSecondaryPage">
                {name}
            </div>
        </Column>
    );
}
