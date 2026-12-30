import { FiSmartphone } from "react-icons/fi";

/**
 * Covers the site when a phone is turned sideways (landscape and short), since
 * the full-screen sections don't fit that little height. Pure CSS: it only
 * shows while the media query matches, and disappears again when you rotate back.
 */
export default function RotateNotice() {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="rotate-notice"
      className="fixed inset-0 z-[100] hidden flex-col items-center justify-center gap-5 bg-ink px-8 text-center [@media(orientation:landscape)_and_(max-height:500px)]:flex"
    >
      <FiSmartphone className="size-10 text-accent" aria-hidden />
      <p id="rotate-notice" className="max-w-md font-display text-xl font-semibold text-fg">
        for the best experience, please browse the website vertically! :')
      </p>
    </div>
  );
}
