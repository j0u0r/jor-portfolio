import Slide from "../components/ui/Slide";
import Backdrop from "../components/ui/Backdrop";
import Reveal from "../components/ui/Reveal";
import Heading from "../components/ui/Heading";
import ResumeCard from "../components/resume/ResumeCard";
import { PROFILE } from "../data/profile";

// Only reachable once PROFILE.resume.ready is true (the nav shows "soon" until then).
export default function Resume() {
  const { file, updated } = PROFILE.resume;
  const fileName = `${PROFILE.name.replace(/\s+/g, "-")}-Resume.pdf`;

  return (
    <Slide id="resume" label="resume!" backdrop={<Backdrop tone="resume" />} className="flex flex-col justify-center">
      <Heading eyebrow="// the one-page version" title="resume!" />
      <Reveal delay={0.15}>
        <p className="mt-5 max-w-lg text-lg font-light text-fg/70">Everything above, condensed into a single PDF.</p>
      </Reveal>
      <Reveal delay={0.25} className="mt-10">
        <ResumeCard file={file} fileName={fileName} updated={updated} />
      </Reveal>
    </Slide>
  );
}
