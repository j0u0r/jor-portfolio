import { FiDownload } from "react-icons/fi";

/** The big "download resume" card. */
export default function ResumeCard({ file, fileName, updated }) {
  return (
    <a
      href={file}
      download={fileName}
      className="group inline-flex items-center gap-5 rounded-3xl border border-fg/10 bg-fg/[0.04] p-5 pr-8 backdrop-blur-sm transition hover:border-accent/60 hover:bg-fg/[0.07]"
    >
      <span className="grid h-20 w-16 place-items-center rounded-lg bg-fg/90 font-mono text-[11px] font-medium text-ink shadow-lg transition group-hover:-rotate-3">
        PDF
      </span>
      <span>
        <span className="block font-display text-2xl font-semibold group-hover:text-accent">download resume</span>
        <span className="mt-1 block font-mono text-xs text-fg/45">updated {updated}</span>
      </span>
      <FiDownload className="ml-4 size-6 text-accent transition group-hover:translate-y-0.5" aria-hidden />
    </a>
  );
}
