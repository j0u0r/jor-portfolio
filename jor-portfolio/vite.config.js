import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The URL path the site lives under. The GitHub Pages workflow sets BASE_PATH
  // (e.g. "/my-repo/"); locally it's just "/".
  base: process.env.BASE_PATH || "/",
  build: {
    rolldownOptions: {
      output: {
        // Put the big libraries in their own files: browsers cache them
        // separately, so a content edit only re-downloads your own code.
        codeSplitting: {
          groups: [
            { name: "react", test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 3 },
            { name: "motion", test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/, priority: 2 },
            { name: "swiper", test: /node_modules[\\/]swiper[\\/]/, priority: 2 },
            { name: "vendor", test: /node_modules[\\/]/, priority: 1 },
          ],
        },
      },
    },
  },
});
