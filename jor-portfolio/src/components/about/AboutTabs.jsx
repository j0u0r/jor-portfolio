import { useRef } from "react";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import Reveal from "../ui/Reveal";
import Swap from "../ui/Swap";
import ScrollPanel from "./ScrollPanel";
import Biography from "./Biography";
import Timeline from "./Timeline";
import Skills from "./Skills";
import Awards from "./Awards";
import { PROFILE } from "../../data/profile";

const { about } = PROFILE;
const TABS = [
  { id: "biography", content: <Biography paragraphs={about.biography} /> },
  { id: "experiences", content: <Timeline items={about.experiences} /> },
  { id: "skills", content: <Skills groups={about.skills} /> },
  { id: "leadership", content: <Timeline items={about.leadership} /> },
  { id: "awards", content: <Awards items={about.awards} /> },
];

/**
 * The about! tabs. Headless UI handles the tab semantics and keyboard support
 * (← → Home End between tabs).
 */
export default function AboutTabs() {
  const panel = useRef(null);

  return (
    <TabGroup onChange={() => panel.current?.scrollTo({ top: 0 })}>
      <Reveal delay={0.2}>
        <TabList className="mt-7 flex gap-3 overflow-x-auto border-b border-fg/10 no-scrollbar touch-pan-x">
          {TABS.map((t) => (
            <Tab
              key={t.id}
              className="-mb-px shrink-0 rounded-t-lg border-b-2 border-transparent px-1.5 pb-3 pt-1 font-display text-base font-semibold text-fg/50 outline-none transition hover:text-fg/80 data-[focus]:bg-fg/10 data-[focus]:text-fg data-[selected]:border-accent data-[selected]:text-fg"
            >
              {t.id}
            </Tab>
          ))}
        </TabList>
      </Reveal>

      {/* Scrolls on its own if your content gets long, before the section changes */}
      <Reveal delay={0.3} className="relative mt-6 h-[min(46vh,22rem)]">
        <ScrollPanel ref={panel}>
          <TabPanels>
            {TABS.map((t) => (
              <TabPanel key={t.id} className="outline-none">
                <Swap>{t.content}</Swap>
              </TabPanel>
            ))}
          </TabPanels>
        </ScrollPanel>
      </Reveal>
    </TabGroup>
  );
}
