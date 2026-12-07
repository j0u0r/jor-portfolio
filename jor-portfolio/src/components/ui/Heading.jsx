import Reveal from "./Reveal";

export default function Heading({ eyebrow, title }) {
  return (
    <div>
      <Reveal>
        <p className="font-mono text-xs text-accent">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-2 font-display text-5xl font-extrabold tracking-tight md:text-7xl">{title}</h2>
      </Reveal>
    </div>
  );
}
