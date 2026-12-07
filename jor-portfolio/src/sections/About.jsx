import Slide from "../components/ui/Slide";
import Backdrop from "../components/ui/Backdrop";
import Reveal from "../components/ui/Reveal";
import Heading from "../components/ui/Heading";
import ProfilePicture from "../components/about/ProfilePicture";
import AboutTabs from "../components/about/AboutTabs";

export default function About() {
  return (
    <Slide
      id="about"
      label="about!"
      backdrop={<Backdrop tone="about" />}
      className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16"
    >
      {/* Left: profile picture */}
      <Reveal className="hidden md:block">
        <ProfilePicture />
      </Reveal>

      {/* Right: introduction */}
      <div className="min-w-0">
        <div className="flex items-end gap-5">
          <Reveal className="md:hidden">
            <ProfilePicture small />
          </Reveal>
          <Heading eyebrow="// about me" title="Jordan Lee Jia Jun, 李家俊" />
        </div>
        <AboutTabs />
      </div>
    </Slide>
  );
}
