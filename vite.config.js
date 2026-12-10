import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { SITE_URL, META_PIXEL_ID, GA4_ID, GOOGLE_SITE_VERIFICATION } from "./site.config.js";
import { FAQ } from "./src/data/faq.js";

const site = SITE_URL.replace(/\/$/, "");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Which branch an HTML file belongs to. */
const branchOf = (ctx) => (/madipakkam/.test(ctx.filename ?? ctx.path ?? "") ? "madipakkam" : "velachery");

/** Meta Pixel + Google Analytics 4 + Search Console tag — only the ones with an ID set. */
function trackingTags() {
  let out = "";
  if (GOOGLE_SITE_VERIFICATION) out += `\n    <meta name="google-site-verification" content="${esc(GOOGLE_SITE_VERIFICATION)}" />`;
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
      const faq = FAQ[branchOf(ctx)];
      const faqHtml =
        "<h2>Frequently asked questions</h2>\n" +
        faq.map((f) => `        <h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("\n");
      const faqSchema = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      });
      return html
        .replaceAll("__SITE_URL__", site)
        .replace("<!--FAQ_HTML-->", faqHtml)
        .replace("<!--FAQ_SCHEMA-->", `<script type="application/ld+json">${faqSchema}</script>`)
        .replace("<!--TRACKING-->", trackingTags());
    },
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
