/** Small "soon" pill for things that aren't ready yet. */
export default function SoonBadge({ className = "" }) {
  return (
    <span
      className={`rounded-full border border-fg/15 px-1.5 py-px font-mono text-[9px] font-normal uppercase tracking-wider text-fg/45 ${className}`}
    >
      soon
    </span>
  );
}
