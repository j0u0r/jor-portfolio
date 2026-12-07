import { useScrollPanel, NO_SWIPE } from "../../hooks/useScrollPanel";

/** A panel that scrolls natively before handing wheel / swipe over to the section swiper. */
export default function ScrollPanel({ ref, children }) {
  useScrollPanel(ref);
  return (
    <div ref={ref} className={`thin-scroll h-full touch-pan-y overflow-y-auto overscroll-contain pr-3 ${NO_SWIPE}`}>
      {children}
    </div>
  );
}
