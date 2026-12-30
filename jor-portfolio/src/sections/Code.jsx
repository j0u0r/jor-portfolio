import { useState } from "react";
import { useMediaQuery } from "usehooks-ts";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { FaGithub } from "react-icons/fa6";
import Slide from "../components/ui/Slide";
import Backdrop from "../components/ui/Backdrop";
import Reveal from "../components/ui/Reveal";
import Heading from "../components/ui/Heading";
import Message from "../components/ui/Message";
import Swap from "../components/ui/Swap";
import CarouselArrow from "../components/code/CarouselArrow";
import RepoCarousel from "../components/code/RepoCarousel";
import RepoSkeletons from "../components/code/RepoSkeletons";
import LiveProjects from "../components/code/LiveProjects";
import { useGithubRepos } from "../hooks/useGithubRepos";
import { EXAMPLE_REPOS } from "../data/exampleRepos";
import { PROFILE } from "../data/profile";

const TABS = ["github!", "live!"];

export default function Code() {
  const { username, featured, hidden } = PROFILE.github;
  const { status, repos, error, retry } = useGithubRepos(username, { featured, hidden });
  const [tab, setTab] = useState(0);
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);
  const profileUrl = username ? `https://github.com/${username}` : "https://github.com";

  const list = status === "unset" ? EXAMPLE_REPOS : repos;
  const link = "text-secondary underline-offset-4 hover:underline";

  // github! controls. Beside the tabs on wider screens; on phones they'd wrap onto a second line of the
  // tab row (making it taller on github! than on live!, which shifted the heading), so there they sit at
  // the top of the github! panel instead. The panels share one grid cell, so the tab row and the
  // heading stay put and the live! cards just start higher.
  const wide = useMediaQuery("(min-width: 640px)");
  const controls = (
    // On wide screens they stay in the tab row on live! too, just invisible and unclickable, so the row
    // keeps its height and the arrows stay wired to the carousel
    <div
      inert={wide && tab !== 0}
      className={`flex items-center gap-2 ${wide ? `pb-2 ${tab === 0 ? "" : "invisible"}` : "mb-4 justify-between"}`}
    >
      <a href={profileUrl} target="_blank" rel="noreferrer" className={`mr-2 inline-flex items-center gap-1.5 font-mono text-xs ${link}`}>
        <FaGithub aria-hidden />
        {username ? `github.com/${username}` : "github.com"} ↗
      </a>
      {list.length > 0 && (
        <div className="flex gap-2">
          <CarouselArrow dir={-1} ref={setPrevEl} />
          <CarouselArrow dir={1} ref={setNextEl} />
        </div>
      )}
    </div>
  );

  return (
    <Slide id="code" label="code!" backdrop={<Backdrop tone="code" />} className="flex flex-col justify-center">
      <Heading eyebrow="// things i've built" title="code!" />

      <TabGroup selectedIndex={tab} onChange={setTab}>
        <Reveal delay={0.15} className="mt-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-fg/10">
          <TabList className="flex gap-3">
            {TABS.map((t) => (
              <Tab
                key={t}
                className="-mb-px shrink-0 rounded-t-lg border-b-2 border-transparent px-1.5 pb-3 pt-1 font-display text-base font-semibold text-fg/70 outline-none transition hover:text-fg/90 data-[focus]:bg-fg/10 data-[focus]:text-fg data-[selected]:border-accent data-[selected]:text-fg"
              >
                {t}
              </Tab>
            ))}
          </TabList>

          {wide && controls}
        </Reveal>

        <Reveal delay={0.25} className="mt-6 md:mt-8">
          {/* Both panels sit in the same grid cell and stay rendered (just made invisible), so the area is
              always as tall as the taller one and the heading doesn't move when switching tabs */}
          <TabPanels className="grid grid-cols-[minmax(0,1fr)]">
            <TabPanel static inert={tab !== 0} className={`min-w-0 outline-none [grid-area:1/1] ${tab === 0 ? "" : "invisible"}`}>
              {!wide && controls}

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
            </TabPanel>

            <TabPanel static inert={tab !== 1} className={`min-w-0 outline-none [grid-area:1/1] ${tab === 1 ? "" : "invisible"}`}>
              <Swap key={tab}>
                <LiveProjects />
              </Swap>
            </TabPanel>
          </TabPanels>
        </Reveal>
      </TabGroup>
    </Slide>
  );
}
