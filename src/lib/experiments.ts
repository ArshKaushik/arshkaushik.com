export type Experiment = {
    src: string;
    alt: string;
    cardColor?: string;
};

export const experiments: Experiment[] = [
    { src: "/experiments/iconSet.webp", alt: "Icon Set" },
    { src: "/experiments/failedDatasources.webp", alt: "Failed Datasources" },
    { src: "/experiments/bookmarkVisual.webp", alt: "Bookmark Visual" },
    { src: "/experiments/goaBootcampLanding.webp", alt: "Goa Bootcamp Landing" },
    { src: "/experiments/designSystemAudit.webp", alt: "Design System Audit" },
    { src: "/experiments/contextualHelpModal.webp", alt: "Contextual Help Modal" },
    { src: "/experiments/modernGallery.webp", alt: "Modern Gallery" },
    { src: "/experiments/fitsoConfirmation.webp", alt: "Fitso Confirmation" },
    { src: "/experiments/nsVisual.webp", alt: "NS Visual" },
    { src: "/experiments/membershipActivated.webp", alt: "Membership Activated" },
    { src: "/experiments/folderVisual.webp", alt: "Folder Visual" },
    { src: "/experiments/nsDashboard.webp", alt: "NS Dashboard" },
];

// mp4 / webm play as a muted looping <video>; everything else (webp, png, gif…) is an <img>. GIFs animate on their own as images, though a video of the same clip is usually many times lighter.
export function experimentKind(src: string): "image" | "video" {
    return /\.(mp4|webm)$/i.test(src) ? "video" : "image";
}
