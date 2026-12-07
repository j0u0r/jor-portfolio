import Reveal from "../ui/Reveal";

/** "scroll" with a line that draws itself downward, at the bottom of the start page. */
export default function ScrollHint() {
  return (
    <Reveal delay={0.6} className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
      <span className="font-mono text-[10px] text-fg/50">scroll</span>
      <span className="relative block h-12 w-px overflow-hidden bg-fg/15">
        <span className="absolute inset-0 animate-scroll-hint bg-accent" />
      </span>
    </Reveal>
  );
}
