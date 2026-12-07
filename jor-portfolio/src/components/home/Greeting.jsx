import { useMemo, useState } from "react";
import { useReducedMotion } from "motion/react";
import { TypeAnimation } from "react-type-animation";
import Reveal from "../ui/Reveal";

// Split into what a reader sees as single characters, so Tamil/Hindi
// combining marks are typed as whole glyphs.
const segmenter = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
const graphemes = (text) => (segmenter ? [...segmenter.segment(text)].map((s) => s.segment) : Array.from(text));

const HOLD_MS = 1700; // how long a finished phrase stays up
const GAP_MS = 400; // pause on the empty line before the next phrase

/**
 * The start page typewriter (react-type-animation): types each greeting, holds,
 * deletes it, then moves on, forever. The language label underneath follows along.
 * With "reduce motion" on, whole phrases simply swap.
 */
export default function Greeting({ greetings }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  const sequence = useMemo(
    () =>
      greetings.flatMap((g, i) =>
        reduce ? [() => setIndex(i), g.text, 2400] : [() => setIndex(i), g.text, HOLD_MS, "", GAP_MS]
      ),
    [greetings, reduce]
  );

  return (
    <>
      <Reveal delay={0.1}>
        {/* Fixed height so the layout doesn't jump while typing */}
        <h1
          aria-label={greetings[0].text}
          className="mt-5 flex min-h-[1.15em] items-center font-display text-[13vw] font-extrabold leading-none tracking-tight sm:text-7xl lg:text-[8.5rem]"
        >
          <TypeAnimation
            key={reduce ? "reduce" : "type"}
            aria-hidden
            wrapper="span"
            className="whitespace-nowrap"
            cursor={false}
            repeat={Infinity}
            sequence={sequence}
            splitter={graphemes}
            speed={{ type: "keyStrokeDelayInMs", value: reduce ? 0 : 110 }}
            deletionSpeed={{ type: "keyStrokeDelayInMs", value: 45 }}
            omitDeletionAnimation={reduce}
          />
          <span aria-hidden className="ml-1 inline-block h-[0.85em] w-[0.08em] min-w-1 animate-caret rounded-sm bg-accent" />
        </h1>
      </Reveal>

      <Reveal delay={0.15}>
        <p aria-hidden className="mt-4 h-5 font-mono text-xs text-fg/45">
          <span key={index} className="inline-block animate-fade-in">
            ↳ {greetings[index].lang}
          </span>
        </p>
      </Reveal>
    </>
  );
}
