import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Self-hosted fonts (no Google Fonts request)
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource/caveat/700.css";

// Swiper's base styles and the modules in use
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/a11y";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
