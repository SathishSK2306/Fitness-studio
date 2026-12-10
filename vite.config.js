import { resolve } from "node:path";
import { renameSync, rmSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import {
  SITE_URL, MADIPAKKAM_URL, META_PIXEL_ID, GA4_ID, GOOGLE_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION_MADIPAKKAM,
} from "./site.config.js";
import { FAQ } from "./src/data/faq.js";

const site = SITE_URL.replace(/\/$/, "");
const mpSite = MADIPAKKAM_URL.replace(/\/$/, "");

/*
 * Which website to build. Each is deployed as its own Vercel project:
 *   npm run build                → Velachery  (www.musclemarkz.com)
 *   SITE=madipakkam npm run build → Madipakkam (madipakkam.musclemarkz.com), page moved to dist/index.html
 * `npm run dev` serves both (/ and /madipakkam/).
 */
const TARGET = process.env.SITE === "madipakkam" ? "madipakkam" : "velachery";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Which branch an HTML file belongs to. */
const branchOf = (ctx) => (/madipakkam/.test(ctx.filename ?? ctx.path ?? "") ? "madipakkam" : "velachery");

/** Meta Pixel + Google Analytics 4 + Search Console tag — only the ones with an ID set. */
function trackingTags(branch) {
  let out = "";
  const verify = branch === "madipakkam" ? GOOGLE_SITE_VERIFICATION_MADIPAKKAM : GOOGLE_SITE_VERIFICATION;
  if (verify) out += `\n    <meta name="google-site-verification" content="${esc(verify)}" />`;
  if (GA4_ID)
    out += `
    <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(GA4_ID)}"></script>
    <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${esc(GA4_ID)}");</script>`;
  if (META_PIXEL_ID)
    out += `
    <script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","${esc(META_PIXEL_ID)}");fbq("track","PageView");</script>
    <noscript><img height="1" width="1" style="display:none" alt="" src="https://www.facebook.com/tr?id=${esc(META_PIXEL_ID)}&ev=PageView&noscript=1" /></noscript>`;
  return out;
}

/**
 * - replaces __SITE_URL__ with the real domain
 * - writes the FAQ as crawlable HTML + Google FAQPage structured data (from src/data/faq.js)
 * - adds tracking tags
 * - emits sitemap.xml + robots.txt (Velachery = homepage = highest priority)
 */
function seo() {
  return {
    name: "muscle-markz-seo",
    transformIndexHtml(html, ctx) {
      const branch = branchOf(ctx);
      const faq = FAQ[branch];
      const faqHtml =
        "<h2>Frequently asked questions</h2>\n" +
        faq.map((f) => `        <h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("\n");
      const faqSchema = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      });
      return html
        .replaceAll("__MADIPAKKAM_URL__", mpSite)
        .replaceAll("__SITE_URL__", site)
        .replace("<!--FAQ_HTML-->", faqHtml)
        .replace("<!--FAQ_SCHEMA-->", `<script type="application/ld+json">${faqSchema}</script>`)
        .replace("<!--TRACKING-->", trackingTags(branch));
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      // Each website gets its own sitemap + robots.txt, listing only its own page.
      const home = TARGET === "madipakkam" ? mpSite : site;
      const urls = `  <url><loc>${home}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>`;
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${home}/sitemap.xml\n`,
      });
    },
    // Madipakkam build: its page is built at dist/madipakkam/index.html — move it to the site root.
    closeBundle() {
      if (TARGET !== "madipakkam") return;
      const out = resolve(__dirname, "dist");
      renameSync(resolve(out, "madipakkam/index.html"), resolve(out, "index.html"));
      rmSync(resolve(out, "madipakkam"), { recursive: true, force: true });
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  build: {
    rollupOptions: {
      input:
        TARGET === "madipakkam"
          ? { madipakkam: resolve(__dirname, "madipakkam/index.html") }
          : { velachery: resolve(__dirname, "index.html") },
    },
  },
});
