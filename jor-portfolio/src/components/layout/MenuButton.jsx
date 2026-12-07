/** The mobile hamburger, which morphs into an ✕ while the menu is open. */
export default function MenuButton({ open, onClick }) {
  const bar = "absolute h-0.5 w-6 rounded bg-fg transition duration-300";
  return (
    <button
      className="relative grid size-10 place-items-center md:hidden"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
    >
      <span className={`${bar} ${open ? "rotate-45" : "-translate-y-1.5"}`} />
      <span className={`${bar} ${open ? "opacity-0" : ""}`} />
      <span className={`${bar} ${open ? "-rotate-45" : "translate-y-1.5"}`} />
    </button>
  );
}
