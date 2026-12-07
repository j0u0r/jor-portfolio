import { motion } from "motion/react";
import NavLink from "./NavLink";
import ThemeSwitcher from "./ThemeSwitcher";
import MenuButton from "./MenuButton";

/**
 * Fixed top bar. The first section ("Jordan Lee!") is the brand on the left;
 * the rest sit on the right, followed by the theme switcher. Clicking any of
 * them calls goToId(id) and Swiper crossfades to that section.
 */
export default function Navbar({ sections, activeId, goToId, menuOpen, onMenuToggle }) {
  const [brand, ...items] = sections;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="absolute inset-0 border-b border-fg/10 bg-gradient-to-b from-ink/80 to-ink/30 backdrop-blur-md" />
      <div className="relative mx-auto flex h-16 items-center gap-4 px-5 md:gap-8 md:px-10">
        <button
          onClick={() => goToId(brand.id)}
          aria-current={activeId === brand.id ? "page" : undefined}
          className={`font-display text-xl font-extrabold tracking-tight transition-colors duration-300 ${
            activeId === brand.id ? "text-accent" : "text-fg hover:text-accent"
          }`}
        >
          {brand.label}
        </button>

        <nav aria-label="Sections" className="ml-auto hidden h-16 items-stretch md:flex">
          {items.map((s) => (
            <NavLink key={s.id} section={s} active={s.id === activeId} onClick={() => goToId(s.id)}>
              {/* Motion moves this one underline between items (shared layoutId) */}
              {s.id === activeId && (
                <motion.span
                  layoutId="nav-underline"
                  aria-hidden
                  className="absolute inset-x-3.5 bottom-0 h-[3px] rounded-full bg-accent"
                  style={{ boxShadow: "0 0 14px 2px color-mix(in oklab, var(--color-accent) 50%, transparent)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
            </NavLink>
          ))}
        </nav>

        <ThemeSwitcher className="ml-auto md:ml-0" />
        <MenuButton open={menuOpen} onClick={onMenuToggle} />
      </div>
    </header>
  );
}
