/** A vertical timeline of roles, used by both the experiences and leadership tabs. */
export default function Timeline({ items }) {
  return (
    <ol className="relative ml-2 space-y-6 border-l border-fg/15 pl-6">
      {items.map((item, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-accent ring-4 ring-ink" />
          <p className="font-mono text-xs text-fg/45">{item.period}</p>
          <h3 className="mt-1 font-display text-xl font-semibold">
            {item.role} <br /><span className="font-normal text-fg/50">{item.org}</span>
          </h3>
          <p className="mt-1 text-fg/70 indent-4"> &#8627; {item.text}</p>
        </li>
      ))}
    </ol>
  );
}
