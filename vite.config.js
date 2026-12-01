import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SITE_URL } from "./site.config.js";

const site = SITE_URL.replace(/\/$/, "");

/**
 * Injects the domain into both HTML pages (__SITE_URL__) and writes
 * sitemap.xml + robots.txt. Velachery is the homepage and gets the highest
 * priority, so search engines treat it as the main branch.
 */
function seo() {
  return {
    name: "muscle-markz-seo",
    transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", site),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const pages = [
        { loc: `${site}/`, priority: "1.0" },
        { loc: `${site}/madipakkam/`, priority: "0.9" },
      ];
      const urls = pages
        .map((p) => `  <url><loc>${p.loc}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
        .join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  build: {
    rollupOptions: {
      input: {
        velachery: resolve(__dirname, "index.html"),
        madipakkam: resolve(__dirname, "madipakkam/index.html"),
      },
    },
  },
});
