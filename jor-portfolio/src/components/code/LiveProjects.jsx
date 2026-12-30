import { FiArrowUpRight, FiGlobe } from "react-icons/fi";
import Message from "../ui/Message";
import { PROFILE } from "../../data/profile";

// Found by vite.config.js: one entry per folder in public/live/ that has an index.html.
const FOLDERS = (import.meta.env.LIVE_PROJECTS ?? []).map((p) => ({
  name: p.name,
  url: `${import.meta.env.BASE_URL}live/${p.slug}/index.html`,
}));

// Plus the outside links listed in src/data/profile.js (live: [...]).
const PROJECTS = [...FOLDERS, ...(PROFILE.live ?? [])].sort((a, b) => a.name.localeCompare(b.name));

/** The live! tab: sites from public/live/ and outside links from profile.js, each with an open! button. */
export default function LiveProjects() {
  if (PROJECTS.length === 0) return <Message>Nothing live yet. Check back soon!</Message>;

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PROJECTS.map((p) => (
        <li
          key={p.url}
          className="flex items-center gap-4 rounded-2xl border border-fg/10 bg-fg/[0.04] p-5 backdrop-blur-sm transition duration-300 hover:border-accent/50 hover:bg-fg/[0.07]"
        >
          <FiGlobe className="size-6 shrink-0 text-fg/70" aria-hidden />
          <h3 className="min-w-0 flex-1 truncate font-display text-lg font-semibold">{p.name}</h3>
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${p.name} in a new tab`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/60 px-4 py-1.5 font-mono text-xs text-accent transition hover:bg-accent hover:text-ink"
          >
            open! <FiArrowUpRight aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
