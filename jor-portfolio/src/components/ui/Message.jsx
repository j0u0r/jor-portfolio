/** A plain card for notices (loading errors, empty states). */
export default function Message({ children }) {
  return <div className="max-w-lg rounded-2xl border border-fg/10 bg-fg/[0.04] p-6 text-fg/75">{children}</div>;
}
