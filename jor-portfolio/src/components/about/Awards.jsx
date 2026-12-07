export default function Awards({ items }) {
  return (
    <ul className="divide-y divide-fg/10">
      {items.map((a, i) => (
        <li key={i} className="flex items-baseline gap-5 py-4 first:pt-0">
          <span className="w-16 shrink-0 font-mono text-xs tabular-nums text-accent">{a.year}</span>
          <div>
            <h3 className="font-display text-lg font-semibold">{a.title}</h3>
            <p className="text-sm text-fg/55">{a.issuer}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
