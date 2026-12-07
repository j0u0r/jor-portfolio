import { motion } from "motion/react";
import { EASE, TIMING } from "../../config";
import { useSlideActive } from "../../context/SlideContext";

/**
 * Content that rises in when its section comes on screen, and sinks away when
 * you leave, so it replays every visit. Give each piece a slightly larger
 * `delay` to stagger headline -> text -> buttons.
 */
export default function Reveal({ as = "div", delay = 0, y = 28, className = "", children, ...rest }) {
  const active = useSlideActive();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      animate={active ? "shown" : "hidden"}
      variants={{
        hidden: { opacity: 0, y, filter: "blur(8px)", transition: { duration: TIMING.hide, ease: EASE } },
        shown: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: TIMING.reveal, delay: TIMING.revealBase + delay, ease: EASE },
        },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
