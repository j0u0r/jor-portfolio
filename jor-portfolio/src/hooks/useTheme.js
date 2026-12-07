import { useEffect } from "react";
import { useLocalStorage } from "usehooks-ts";
import { DEFAULT_THEME, THEMES } from "../data/themes";

/**
 * The current theme, remembered in localStorage. Sets <html data-theme="…">,
 * which swaps the colour variables in index.css. (index.html reads the same
 * key before React loads, so a reload never flashes the wrong theme.)
 */
export function useTheme() {
  const [saved, setTheme] = useLocalStorage("theme", DEFAULT_THEME);
  const index = Math.max(0, THEMES.findIndex((t) => t.id === saved));
  const theme = THEMES[index];
  const next = THEMES[(index + 1) % THEMES.length];

  useEffect(() => {
    document.documentElement.dataset.theme = theme.id;
  }, [theme.id]);

  return { theme, next, cycle: () => setTheme(next.id) };
}
