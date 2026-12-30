import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, HashNavigation, Keyboard, Mousewheel } from "swiper/modules";
import Navbar from "./components/layout/Navbar";
import MobileMenu from "./components/layout/MobileMenu";
import PageDots from "./components/layout/PageDots";
import SlideCounter from "./components/layout/SlideCounter";
import RotateNotice from "./components/layout/RotateNotice";
import PuzzleBackdrop from "./components/ui/PuzzleBackdrop";
import Home from "./sections/Home";
import About from "./sections/About";
import Code from "./sections/Code";
import Connect from "./sections/Connect";
import Resume from "./sections/Resume";
import { SlideContext } from "./context/SlideContext";
import { useExtraSlideKeys } from "./hooks/useExtraSlideKeys";
import { PROFILE } from "./data/profile";
import { TIMING } from "./config";

// Order here = order in the nav, the dots and the scroll sequence.
// Disabled sections still show in the nav (marked "soon") but are skipped.
const SECTIONS = [
  { id: "home", label: `${PROFILE.name}!`, Component: Home },
  { id: "about", label: "about!", Component: About },
  { id: "code", label: "code!", Component: Code },
  { id: "connect", label: "connect!", Component: Connect },
  { id: "resume", label: "resume!", Component: Resume, disabled: !PROFILE.resume.ready },
];
const ACTIVE = SECTIONS.filter((s) => !s.disabled);
const IDS = ACTIVE.map((s) => s.id);
const indexFromHash = () => Math.max(0, IDS.indexOf(window.location.hash.slice(1)));

export default function App() {
  const [swiper, setSwiper] = useState(null);
  const [index, setIndex] = useState(indexFromHash);
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = useCallback((i) => swiper?.slideTo(i), [swiper]);
  const goToId = useCallback((id) => IDS.includes(id) && goTo(IDS.indexOf(id)), [goTo]);

  // The mobile menu takes over the keyboard while it's open
  useEffect(() => {
    if (!swiper || swiper.destroyed) return;
    if (menuOpen) swiper.keyboard.disable();
    else swiper.keyboard.enable();
  }, [swiper, menuOpen]);
  useExtraSlideKeys(swiper, !menuOpen);

  return (
    // reducedMotion="user": people with "reduce motion" on get the fades without the movement
    <MotionConfig reducedMotion="user">
      <div id="app" className="relative h-dvh w-full overflow-hidden bg-ink">
        {/* Shared by every section (they're see-through), so the pieces travel as you move between them */}
        <PuzzleBackdrop progress={ACTIVE.length > 1 ? index / (ACTIVE.length - 1) : 1} />

        <Navbar
          sections={SECTIONS}
          activeId={IDS[index]}
          goToId={goToId}
          menuOpen={menuOpen}
          onMenuToggle={() => setMenuOpen((o) => !o)}
        />
        <MobileMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          sections={SECTIONS}
          activeId={IDS[index]}
          goToId={goToId}
        />

        {/*
          Swiper shows one full-screen section at a time and crossfades between them.
          Wheel, trackpad, swipe, ↑ ↓ PageUp PageDown and #hash links all go through it;
          one gesture moves exactly one section.
        */}
        <Swiper
          className="h-full w-full"
          modules={[EffectFade, Mousewheel, Keyboard, HashNavigation]}
          direction="vertical"
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={TIMING.slideMs}
          initialSlide={index}
          simulateTouch={false}
          threshold={8}
          mousewheel={{ forceToAxis: true, thresholdDelta: 4, eventsTarget: "#app" }}
          keyboard={{ enabled: true, onlyInViewport: false }}
          hashNavigation={{ replaceState: true, watchState: true }}
          onSwiper={setSwiper}
          onSlideChange={(s) => setIndex(s.activeIndex)}
        >
          {ACTIVE.map(({ id, Component }, i) => (
            <SwiperSlide key={id} data-hash={id}>
              <SlideContext value={i === index}>
                <Component goToId={goToId} />
              </SlideContext>
            </SwiperSlide>
          ))}
        </Swiper>

        <PageDots sections={ACTIVE} index={index} goTo={goTo} />
        <SlideCounter index={index} total={ACTIVE.length} />
        <RotateNotice />
      </div>
    </MotionConfig>
  );
}
