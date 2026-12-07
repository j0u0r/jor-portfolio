/**
 * The root of every section: a full-screen <section> with its backdrop behind
 * and the content column on top. Swiper (in App.jsx) handles the crossfade.
 */
export default function Slide({ id, label, backdrop, className = "", children }) {
  return (
    <section id={id} aria-label={label} className="relative h-full w-full overflow-hidden bg-ink">
      {backdrop}
      <div className={`relative z-10 mx-auto h-full max-w-7xl px-6 pt-16 md:pl-16 md:pr-24 ${className}`}>{children}</div>
    </section>
  );
}
