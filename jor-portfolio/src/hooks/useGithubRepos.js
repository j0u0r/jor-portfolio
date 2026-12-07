import { useMemo } from "react";
import useSWRImmutable from "swr/immutable";

const storageKey = (username) => `gh-repos:${username}`;

function readCache(username) {
  try {
    const saved = sessionStorage.getItem(storageKey(username));
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined; // storage unavailable: just fetch
  }
}

async function fetchRepos(username) {
  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
    { headers: { Accept: "application/vnd.github+json" } }
  );
  if (res.status === 404) throw new Error(`GitHub can't find a user called “${username}”.`);
  if (res.status === 403 || res.status === 429) throw new Error("GitHub's hourly limit was reached. Try again in a little while.");
  if (!res.ok) throw new Error(`GitHub returned an error (${res.status}).`);

  const repos = (await res.json())
    .filter((r) => !r.fork && !r.archived)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
    }));
  try {
    sessionStorage.setItem(storageKey(username), JSON.stringify(repos));
  } catch {
    /* ignore */
  }
  return repos;
}

/**
 * Loads a user's public, non-fork repos from the GitHub REST API with SWR.
 * SWR keeps the result in memory and the sessionStorage copy survives reloads,
 * so GitHub is asked at most once per session (the unauthenticated limit is
 * 60 requests an hour per visitor).
 *
 * status: "unset" (no username yet) | "loading" | "ready" | "error"
 */
export function useGithubRepos(username, { featured = [], hidden = [] } = {}) {
  const cached = useMemo(() => (username ? readCache(username) : undefined), [username]);
  const { data, error, mutate, isValidating } = useSWRImmutable(username && !cached ? username : null, fetchRepos, {
    shouldRetryOnError: false,
  });
  const all = cached ?? data;

  const repos = useMemo(() => {
    if (!all) return [];
    const rank = (name) => {
      const i = featured.indexOf(name);
      return i === -1 ? Infinity : i;
    };
    return all
      .filter((r) => !hidden.includes(r.name))
      .sort((a, b) => rank(a.name) - rank(b.name) || new Date(b.pushedAt) - new Date(a.pushedAt));
  }, [all, featured, hidden]);

  if (!username) return { status: "unset", repos: [] };
  if (all) return { status: "ready", repos };
  if (error && !isValidating) {
    return { status: "error", repos: [], error: error.message || "Couldn't reach GitHub.", retry: () => mutate() };
  }
  return { status: "loading", repos: [] };
}
