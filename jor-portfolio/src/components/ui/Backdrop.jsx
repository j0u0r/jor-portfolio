import { motion } from "motion/react";
import { useSlideActive } from "../../context/SlideContext";

// Each section gets its own glow, mixed from the current theme's accent and
// secondary colours so it follows the theme switcher. Swap these for photos or
// video (an <img> or <video> with object-cover works the same way).
const a = (pct) => `color-mix(in oklab, var(--color-accent) ${pct}%, transparent)`;
const s = (pct) => `color-mix(in oklab, var(--color-secondary) ${pct}%, transparent)`;

const TONES = {
  home: `radial-gradient(55% 65% at 78% 30%, ${a(26)} 0%, transparent 62%), radial-gradient(50% 60% at 10% 90%, ${s(30)} 0%, transparent 65%)`,
  about: `radial-gradient(55% 60% at 22% 40%, ${s(30)} 0%, transparent 62%), radial-gradient(40% 50% at 90% 85%, ${a(24)} 0%, transparent 65%)`,
  code: `radial-gradient(60% 55% at 50% 100%, ${s(30)} 0%, transparent 65%), radial-gradient(40% 45% at 85% 10%, ${a(22)} 0%, transparent 60%)`,
  connect: `radial-gradient(60% 70% at 70% 55%, ${a(26)} 0%, transparent 60%), radial-gradient(45% 55% at 10% 20%, ${s(28)} 0%, transparent 62%)`,
  resume: `radial-gradient(55% 60% at 30% 60%, ${s(28)} 0%, transparent 62%), radial-gradient(45% 50% at 85% 25%, ${a(24)} 0%, transparent 62%)`,
};

export default function Backdrop({ tone = "home" }) {
  const active = useSlideActive();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* Slow push-in, like a camera settling on a shot. Resets once the section has faded out. */}
      <motion.div
        className="absolute inset-0"
        style={{ background: TONES[tone] }}
        initial={{ scale: 1.12 }}
        animate={{ scale: active ? 1 : 1.12 }}
        transition={active ? { duration: 2.4, ease: [0.16, 1, 0.3, 1] } : { duration: 0, delay: 1.1 }}
      />
      {/* Dot grid, fading out toward the edges */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(color-mix(in oklab, var(--color-fg) 18%, transparent) 1px, transparent 1.2px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(80% 70% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(80% 70% at 50% 50%, black 30%, transparent 100%)",
        }}
      />
      <div className="grain absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 45%, color-mix(in oklab, var(--color-shade) 70%, transparent) 100%)" }}
      />
    </div>
  );
}
