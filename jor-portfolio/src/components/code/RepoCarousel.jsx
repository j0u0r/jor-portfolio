import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Mousewheel, Navigation } from "swiper/modules";
import RepoCard from "./RepoCard";

/**
 * The repo cards in a horizontal Swiper. Drag or swipe, scroll sideways on a
 * trackpad, use the arrow buttons, or focus it and press ← →. Vertical scrolls
 * pass through to the section swiper. The arrow buttons live in the section
 * header (prevEl / nextEl) and Swiper's Navigation module wires them up.
 */
export default function RepoCarousel({ repos, example, prevEl, nextEl }) {
  const [swiper, setSwiper] = useState(null);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      swiper?.slideNext();
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      swiper?.slidePrev();
    }
  };

  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Repositories"
      onKeyDown={onKeyDown}
      className="-mx-6 rounded-2xl md:mx-0 md:[mask-image:linear-gradient(to_right,black_85%,transparent)]"
    >
      <Swiper
        className="repo-carousel !px-6 !pb-4 md:!px-0"
        modules={[Navigation, Mousewheel, A11y]}
        onSwiper={setSwiper}
        nested
        grabCursor
        slidesPerView="auto"
        spaceBetween={20}
        speed={500}
        navigation={{ prevEl, nextEl }}
        mousewheel={{ forceToAxis: true }}
        a11y={{ prevSlideMessage: "Previous repos", nextSlideMessage: "Next repos" }}
      >
        {repos.map((r) => (
          <SwiperSlide key={r.name} className="!w-[78vw] pt-1 sm:!w-80">
            <RepoCard repo={r} example={example} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
