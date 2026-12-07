// The theme button in the header cycles through these, in this order.
// The colours themselves live in src/index.css under [data-theme="…"].
export const THEMES = [
  { id: "blue", label: "blue" }, // dark grey + light/blue (main theme)
  { id: "forest", label: "forest" }, // dark grey + light/forest green
  { id: "cyberpunk", label: "cyberpunk" },
  { id: "blossom", label: "blossom" }, // pink + purple
  { id: "dark", label: "dark" },
  { id: "light", label: "light" },
];

export const DEFAULT_THEME = THEMES[0].id;
