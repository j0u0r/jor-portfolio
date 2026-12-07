// One place to tune how the slide transitions feel.
export const EASE = [0.65, 0, 0.35, 1]; // smooth ease-in-out

export const TIMING = {
  slideMs: 1000, // Swiper crossfade between sections
  reveal: 0.8, // seconds for each piece of content to rise in
  revealBase: 0.35, // delay before the first piece of content appears (lets the fade get going)
  hide: 0.3, // seconds for content to sink away when its section is left
  // Wheel events closer together than this belong to the same gesture
  // (trackpad inertia keeps firing for a second or more). Used by scroll panels.
  wheelGapMs: 180,
  swipePx: 50, // minimum vertical swipe on touch screens inside a scroll panel
};
