import { FaLinkedin } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import SoonBadge from "../ui/SoonBadge";

/** LinkedIn link, or a dashed "soon" card until linkedin.ready is true. */
export default function LinkedInCard({ linkedin }) {
  const { url, ready } = linkedin;
  return (
    <div
      className={`flex h-full flex-col rounded-3xl border p-6 md:p-8 ${
        ready ? "border-fg/10 bg-fg/[0.04]" : "border-dashed border-fg/15 bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-fg/45">linkedin</p>
        {!ready && <SoonBadge className="px-2 py-0.5 text-[10px]" />}
      </div>
      <FaLinkedin className={`mt-4 size-9 ${ready ? "text-secondary" : "text-fg/20"}`} aria-hidden />
      <div className="mt-auto pt-6">
        {ready ? (
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-fg/25 px-5 py-2.5 font-display text-sm font-semibold transition hover:border-secondary hover:text-secondary"
          >
            view my profile <FiArrowUpRight aria-hidden />
          </a>
        ) : (
          <>
            <button
              disabled
              className="cursor-not-allowed rounded-full border border-fg/10 px-5 py-2.5 font-display text-sm font-semibold text-fg/30"
            >
              view my profile
            </button>
            <p className="mt-3 text-sm text-fg/45">Still polishing this one. Check back soon!</p>
          </>
        )}
      </div>
    </div>
  );
}
