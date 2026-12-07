/** Bottom-left "02 —— 04" counter with a progress line. */
export default function SlideCounter({ index, total }) {
  return (
    <div className="pointer-events-none fixed bottom-6 left-10 z-30 hidden items-center gap-4 md:flex">
      <span key={index} className="animate-fade-in font-mono text-2xl text-fg">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="relative h-px w-16 bg-fg/20">
        <span
          className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </span>
      <span className="font-mono text-xs text-fg/40">{String(total).padStart(2, "0")}</span>
    </div>
  );
}
