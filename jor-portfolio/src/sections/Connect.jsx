import Slide from "../components/ui/Slide";
import Backdrop from "../components/ui/Backdrop";
import Reveal from "../components/ui/Reveal";
import Heading from "../components/ui/Heading";
import EmailCard from "../components/connect/EmailCard";
import LinkedInCard from "../components/connect/LinkedInCard";
import { PROFILE } from "../data/profile";

export default function Connect() {
  const { email, linkedin } = PROFILE.connect;

  return (
    <Slide id="connect" label="connect!" backdrop={<Backdrop tone="connect" />} className="flex flex-col justify-center">
      <Heading eyebrow="// let's talk" title="connect!" />
      <Reveal delay={0.15}>
        <p className="mt-5 max-w-lg text-lg font-light text-fg/70">
          Have a question, an opportunity, or just want to say hi? My inboxes are open! :D
        </p>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <Reveal delay={0.25}>
          <EmailCard email={email} />
        </Reveal>
        <Reveal delay={0.35}>
          <LinkedInCard linkedin={linkedin} />
        </Reveal>
      </div>
    </Slide>
  );
}
