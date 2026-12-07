import { createContext, useContext } from "react";

/**
 * Tells everything inside a section whether that section is the one on screen.
 * Reveal and Backdrop use it to replay their entrance every time you arrive.
 * Outside any section (e.g. the mobile menu) it defaults to active.
 */
export const SlideContext = createContext(true);

export function useSlideActive() {
  return useContext(SlideContext);
}
