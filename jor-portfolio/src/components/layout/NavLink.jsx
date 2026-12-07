import SoonBadge from "../ui/SoonBadge";

/** One desktop nav item. Disabled sections show "soon" and can't be clicked. */
export default function NavLink({ section, active, onClick, children }) {
  if (section.disabled) {
    return (
      <span
        aria-disabled="true"
        title="Coming soon"
        className="flex cursor-not-allowed items-center gap-2 px-4 font-display text-[17px] font-semibold text-fg/30"
      >
        {section.label}
        <SoonBadge />
      </span>
    );
  }
  return (
    <button
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`relative px-4 font-display text-[17px] font-semibold transition-colors duration-300 ${
        active ? "text-fg" : "text-fg/55 hover:text-fg/90"
      }`}
    >
      {section.label}
      {children}
    </button>
  );
}
