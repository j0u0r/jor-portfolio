import { AnimatePresence, motion } from "motion/react";
import { IoColorPaletteOutline } from "react-icons/io5";
import { useTheme } from "../../hooks/useTheme";

/** Header button that cycles forest → cyberpunk → dark → light → pink → forest… */
export default function ThemeSwitcher({ className = "" }) {
  const { theme, next, cycle } = useTheme();

  return (
    <button
      onClick={cycle}
      title={`Theme: ${theme.label}. Click for ${next.label}`}
      aria-label={`Theme: ${theme.label}. Switch to ${next.label}`}
      className={`group flex h-9 items-center gap-2 rounded-full border border-fg/15 pl-2.5 pr-2.5 text-fg/80 transition hover:border-accent hover:text-fg md:pr-3.5 ${className}`}
    >
      <IoColorPaletteOutline className="size-[18px] transition group-hover:rotate-12 group-hover:text-accent" aria-hidden />
      {/* A little swatch painted in the current theme's colours */}
      <span data-theme={theme.id} aria-hidden className="flex overflow-hidden rounded-full border border-fg/20">
        <span className="size-2.5 bg-ink" />
        <span className="size-2.5 bg-accent" />
      </span>
      <span className="relative hidden h-4 w-[3.9rem] overflow-hidden text-left font-mono text-[11px] leading-4 md:block">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={theme.id}
            className="absolute inset-0"
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {theme.label}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
