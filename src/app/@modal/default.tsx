// Parallel-route fallback for the @modal slot: render nothing when the URL
// isn't the résumé modal (e.g. on "/", or on a hard load of /resume).
export default function ModalDefault() {
    return null;
}
