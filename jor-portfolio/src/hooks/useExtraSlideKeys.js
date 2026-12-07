import { useEventListener } from "usehooks-ts";

/**
 * Swiper's Keyboard module handles ↑ ↓ PageUp PageDown. This adds the rest of
 * the usual "presentation" keys: Space / Shift+Space, Home and End.
 */
export function useExtraSlideKeys(swiper, enabled) {
  useEventListener("keydown", (e) => {
    if (!swiper || !enabled || e.defaultPrevented) return;
    const el = e.target;
    if (el.closest?.("input, textarea, select, [contenteditable=true]")) return;
    // Space on a focused button or link should press it, not change sections.
    if (e.key === " " && el.closest?.("button, a, [role=tab]")) return;

    const last = swiper.slides.length - 1;
    const actions = {
      " ": () => (e.shiftKey ? swiper.slidePrev() : swiper.slideNext()),
      Home: () => swiper.slideTo(0),
      End: () => swiper.slideTo(last),
    };
    const action = actions[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  });
}
