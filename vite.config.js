import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import seoPlugin from "./scripts/seo-plugin.js";

// https://vitejs.dev/config/
export default defineConfig({
  // seoPlugin adds meta tags, JSON-LD, crawler fallback text and sitemap.xml.
  plugins: [react(), seoPlugin()],
  base: "/", // Use root path for custom domain, otherwise use "/repo-name/" for GitHub Pages
  build: {
    outDir: "dist",
    assetsDir: "assets",
    emptyOutDir: true,
  },
});