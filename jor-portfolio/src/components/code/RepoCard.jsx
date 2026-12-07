import { FiArrowUpRight } from "react-icons/fi";
import { GoRepo, GoRepoForked, GoStar } from "react-icons/go";
import { LANG_COLORS } from "../../data/languageColors";

export default function RepoCard({ repo, example }) {
  const Tag = example ? "div" : "a";
  const linkProps = example ? {} : { href: repo.url, target: "_blank", rel: "noreferrer" };
  return (
    <div>
      <Tag
        {...linkProps}
        className="group flex h-60 flex-col rounded-2xl border border-fg/10 bg-fg/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-fg/[0.07]"
      >
        <div className="flex items-center justify-between text-fg/50">
          <GoRepo className="size-6" aria-hidden />
          {!example && <FiArrowUpRight className="size-4 transition group-hover:text-accent" aria-hidden />}
        </div>
        <h3 className="mt-4 truncate font-display text-xl font-semibold group-hover:text-accent">{repo.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-fg/60">{repo.description || "No description yet."}</p>
        <div className="mt-auto flex items-center gap-4 pt-4 font-mono text-xs text-fg/50">
          {repo.language && (
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={{ background: LANG_COLORS[repo.language] ?? "#9ca3af" }} />
              {repo.language}
            </span>
          )}
          <span title="Stars" className="flex items-center gap-1">
            <GoStar aria-hidden /> {repo.stars}
          </span>
          <span title="Forks" className="flex items-center gap-1">
            <GoRepoForked aria-hidden /> {repo.forks}
          </span>
          {repo.pushedAt && (
            <span className="ml-auto">{new Date(repo.pushedAt).toLocaleDateString(undefined, { month: "short", year: "numeric" })}</span>
          )}
        </div>
      </Tag>
      {!example && repo.homepage && (
        <a href={repo.homepage} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-secondary hover:underline">
          live site <FiArrowUpRight aria-hidden />
        </a>
      )}
    </div>
  );
}
