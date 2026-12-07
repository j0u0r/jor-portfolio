/** Grey placeholder cards while GitHub loads. */
export default function RepoSkeletons() {
  return (
    <div className="flex gap-5 overflow-hidden" aria-label="Loading repositories">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="h-60 w-[78vw] shrink-0 animate-pulse rounded-2xl border border-fg/10 bg-fg/[0.04] sm:w-80" />
      ))}
    </div>
  );
}
