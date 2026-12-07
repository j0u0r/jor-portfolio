import { useState } from "react";
import { FaGithub } from "react-icons/fa6";
import Slide from "../components/ui/Slide";
import Backdrop from "../components/ui/Backdrop";
import Reveal from "../components/ui/Reveal";
import Heading from "../components/ui/Heading";
import Message from "../components/ui/Message";
import CarouselArrow from "../components/code/CarouselArrow";
import RepoCarousel from "../components/code/RepoCarousel";
import RepoSkeletons from "../components/code/RepoSkeletons";
import { useGithubRepos } from "../hooks/useGithubRepos";
import { EXAMPLE_REPOS } from "../data/exampleRepos";
import { PROFILE } from "../data/profile";

export default function Code() {
  const { username, featured, hidden } = PROFILE.github;
  const { status, repos, error, retry } = useGithubRepos(username, { featured, hidden });
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);
  const profileUrl = username ? `https://github.com/${username}` : "https://github.com";

  const list = status === "unset" ? EXAMPLE_REPOS : repos;
  const link = "text-secondary underline-offset-4 hover:underline";

  return (
    <Slide id="code" label="code!" backdrop={<Backdrop tone="code" />} className="flex flex-col justify-center">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading eyebrow="// public repos on github" title="code!" />
        <Reveal delay={0.15} className="flex items-center gap-2">
          <a href={profileUrl} target="_blank" rel="noreferrer" className={`mr-2 inline-flex items-center gap-1.5 font-mono text-xs ${link}`}>
            <FaGithub aria-hidden />
            {username ? `github.com/${username}` : "github.com"} ↗
          </a>
          {list.length > 0 && (
            <>
              <CarouselArrow dir={-1} ref={setPrevEl} />
              <CarouselArrow dir={1} ref={setNextEl} />
            </>
          )}
        </Reveal>
      </div>

      <Reveal delay={0.25} className="mt-8 md:mt-10">
        {status === "unset" && (
          <p className="mb-4 font-mono text-xs text-accent/80">example cards: add your GitHub username in src/data/profile.js</p>
        )}

        {status === "loading" && <RepoSkeletons />}

        {status === "error" && (
          <Message>
            {error}{" "}
            <button onClick={retry} className={link}>
              Try again
            </button>{" "}
            or{" "}
            <a href={profileUrl} target="_blank" rel="noreferrer" className={link}>
              see my repos on GitHub ↗
            </a>
          </Message>
        )}

        {status === "ready" && list.length === 0 && <Message>No public repositories yet. Check back soon!</Message>}

        {list.length > 0 && <RepoCarousel repos={list} example={status === "unset"} prevEl={prevEl} nextEl={nextEl} />}
      </Reveal>
    </Slide>
  );
}
