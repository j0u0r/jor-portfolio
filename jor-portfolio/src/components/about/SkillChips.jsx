/** A wrapping row of skill pills. `dashed` marks things still being learned. */
export default function SkillChips({ items, dashed = false }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {items.map((s, i) => (
        <li
          key={i}
          className={`rounded-full border px-3.5 py-1.5 text-sm ${
            dashed ? "border-dashed border-accent/50 text-fg/80" : "border-fg/15 bg-fg/[0.04] text-fg/85"
          }`}
        >
          {s}
        </li>
      ))}
    </ul>
  );
}
