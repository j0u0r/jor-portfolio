import { useEffect } from "react";
import { useSwiper } from "swiper/react";
import { TIMING } from "../config";

// Swiper ignores wheel / swipe input that starts inside elements with these classes.
const NO_WHEEL = "swiper-no-mousewheel";
export const NO_SWIPE = "swiper-no-swiping";

/** Can this element still scroll in the given direction (+ down, - up)? */
function canScroll(el, dir) {
  if (el.scrollHeight <= el.clientHeight + 1) return false;
  return dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0;
}

/**
 * Lets a scrollable panel inside a section (the about! tab content) scroll
 * natively first, and only hand over to Swiper once you reach its edge.
 *
 * Wheel: while the panel can still scroll (or the same trackpad gesture is still
 * coasting), it gets the swiper-no-mousewheel class so Swiper leaves the event
 * alone. After a short pause at the edge, the next wheel changes the section.
 *
 * Touch: the panel is always swiper-no-swiping (so it scrolls natively). A swipe
 * that starts at the panel's edge and keeps going past it changes the section.
 */
export function useScrollPanel(ref) {
  const swiper = useSwiper();

  useEffect(() => {
    const el = ref.current;
    if (!el || !swiper) return;

    let lastWheel = 0;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      const keep = canScroll(el, Math.sign(e.deltaY)) || now - lastWheel < TIMING.wheelGapMs;
      el.classList.toggle(NO_WHEEL, keep);
      if (keep) lastWheel = now;
    };

    let start = null;
    const onTouchStart = (e) => {
      const t = e.touches[0];
      start = { x: t.clientX, y: t.clientY, down: canScroll(el, 1), up: canScroll(el, -1) };
    };
    const onTouchEnd = (e) => {
      if (!start) return;
      const t = e.changedTouches[0];
      const dy = start.y - t.clientY;
      const dx = start.x - t.clientX;
      const { down, up } = start;
      start = null;
      if (Math.abs(dy) < TIMING.swipePx || Math.abs(dy) < Math.abs(dx)) return;
      if (dy > 0 && !down) swiper.slideNext();
      if (dy < 0 && !up) swiper.slidePrev();
    };

    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [ref, swiper]);
}
