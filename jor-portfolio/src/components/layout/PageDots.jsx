/** Right-hand pagination. Only enabled sections. Hover a dot to see its name. */
export default function PageDots({ sections, index, goTo }) {
  return (
    <nav aria-label="Section navigation" className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex">
      {sections.map((s, i) => {
        const active = i === index;
        return (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            aria-label={`Go to ${s.label}`}
            aria-current={active ? "true" : undefined}
            className="group flex items-center gap-3 py-1"
          >
            <span
              className={`font-mono text-[11px] transition duration-300 ${
                active ? "text-fg/80" : "translate-x-2 text-fg/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block w-1 rounded-full transition-all duration-500 ${
                active ? "h-7 bg-accent" : "h-1 bg-fg/40 group-hover:bg-fg"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
