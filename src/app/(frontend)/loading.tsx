/** Shown at once while the next page loads, so a click on a menu link always answers straight away. */
export default function Loading() {
  return (
    <div className="page-loading" role="status" aria-live="polite">
      <span className="page-loading-bar" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
