import { useEffect, useState } from "react";
import { useCopyToClipboard } from "usehooks-ts";
import { FiCheck, FiCopy, FiMail } from "react-icons/fi";

/** Email address with "send an email" and "copy address". */
export default function EmailCard({ email }) {
  const [, copy] = useCopyToClipboard();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const onCopy = async () => {
    if (await copy(email)) return setCopied(true);
    // Clipboard blocked: select the address so it can be copied by hand
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("connect-email"));
    window.getSelection()?.removeAllRanges();
    window.getSelection()?.addRange(range);
  };

  const button = "inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-sm font-semibold transition";

  return (
    <div className="h-full rounded-3xl border border-fg/10 bg-fg/[0.04] p-6 backdrop-blur-sm md:p-8">
      <p className="flex items-center gap-2 font-mono text-xs text-fg/45">
        <FiMail aria-hidden /> email
      </p>
      <p id="connect-email" className="mt-3 select-all break-all font-display text-2xl font-semibold text-accent md:text-4xl">
        {email}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={`mailto:${email}`} className={`${button} bg-accent text-ink hover:bg-fg`}>
          send an email
        </a>
        <button onClick={onCopy} className={`${button} border border-fg/25 hover:border-fg hover:bg-fg/10`}>
          {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
          <span aria-live="polite">{copied ? "copied!" : "copy address"}</span>
        </button>
      </div>
    </div>
  );
}
