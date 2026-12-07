import Slide from "../components/ui/Slide";
import Backdrop from "../components/ui/Backdrop";
import Reveal from "../components/ui/Reveal";
import Greeting from "../components/home/Greeting";
import ScrollHint from "../components/home/ScrollHint";
import { PROFILE } from "../data/profile";

export default function Home({ goToId }) {
  return (
    <Slide id="home" label={`${PROFILE.name}!`} backdrop={<Backdrop tone="home" />} className="flex flex-col justify-center">
      <Reveal>
        <p className="font-mono text-xs text-fg/50">
          <span className="text-accent">~/{PROFILE.name.toLowerCase().replace(/\s+/g, "-")}</span> $ say hello
        </p>
      </Reveal>

      <Greeting greetings={PROFILE.greetings} />

      <Reveal delay={0.25}>
        <p className="mt-10 max-w-xl text-lg font-light text-fg/75 md:text-xl">
          I'm <span className="font-medium text-fg">{PROFILE.name}</span>. {PROFILE.tagline}
        </p>
      </Reveal>

      <Reveal delay={0.35} className="mt-9 flex flex-wrap gap-3">
        <button
          onClick={() => goToId("about")}
          className="rounded-full bg-accent px-6 py-3 font-display text-base font-semibold text-ink transition hover:bg-fg"
        >
          about me
        </button>
        <button
          onClick={() => goToId("code")}
          className="rounded-full border border-fg/25 px-6 py-3 font-display text-base font-semibold text-fg/90 transition hover:border-fg hover:bg-fg/10"
        >
          see my code
        </button>
      </Reveal>

      <ScrollHint />
    </Slide>
  );
}
