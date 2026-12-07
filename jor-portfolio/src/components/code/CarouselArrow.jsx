import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

/** Prev / next button for the repo carousel. Swiper's Navigation module disables it at the ends. */
export default function CarouselArrow({ dir, ref }) {
  const Icon = dir > 0 ? FiArrowRight : FiArrowLeft;
  return (
    <button
      ref={ref}
      aria-label={dir > 0 ? "Next repos" : "Previous repos"}
      className="grid size-10 place-items-center rounded-full border border-fg/20 text-fg/80 transition hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30"
    >
      <Icon className="size-4" aria-hidden />
    </button>
  );
}
