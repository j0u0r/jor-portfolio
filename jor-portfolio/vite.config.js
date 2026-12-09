import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { existsSync, readdirSync, readFileSync } from "node:fs";

// Every folder in public/live/ with an index.html is a standalone live project.
// The list is baked into the app as import.meta.env.LIVE_PROJECTS (restart dev to pick up new folders).
function findLiveProjects() {
  const dir = new URL("./public/live/", import.meta.url);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(new URL(`${d.name}/index.html`, dir)))
    .map((d) => {
      const html = readFileSync(new URL(`${d.name}/index.html`, dir), "utf8");
      const title = html.match(/<title>([^<]*)<\/title>/i)?.[1].trim();
      return { slug: d.name, name: title || d.name };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The URL path the site lives under. The GitHub Pages workflow sets BASE_PATH
  // (e.g. "/my-repo/"); locally it's just "/".
  base: process.env.BASE_PATH || "/",
  define: {
    "import.meta.env.LIVE_PROJECTS": JSON.stringify(findLiveProjects()),
  },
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
