// The theme button in the header cycles through these, in this order.
// The colours themselves live in src/index.css under [data-theme="…"].
export const THEMES = [
  { id: "slate", label: "slate" }, // dark grey + light/blue (main theme)
  { id: "forest", label: "forest" }, // dark grey + light/forest green
  { id: "cyberpunk", label: "cyberpunk" },
  { id: "dark", label: "dark" },
  { id: "light", label: "light" },
  { id: "blossom", label: "pink" }, // pink + purple
];

export const DEFAULT_THEME = THEMES[0].id;
