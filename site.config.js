// ONE place for the domain and marketing IDs. Used by vite.config.js to
// write SEO tags, sitemap.xml, robots.txt and the tracking scripts.

export const SITE_URL = "https://www.musclemarkz.com";

// Short addresses that forward to the real pages (see vercel.json).
export const SUBDOMAINS = {
  madipakkam: "madipakkam.musclemarkz.com", // → www.musclemarkz.com/madipakkam/
  velachery: "velachery.musclemarkz.com", //   → www.musclemarkz.com/
};

// Paste IDs here to switch tracking on. Leave "" to keep it off.
export const META_PIXEL_ID = ""; //            Meta Events Manager → Data sources → Pixel ID (digits only)
export const GA4_ID = ""; //                   Google Analytics → Admin → Data streams → "G-XXXXXXX"
export const GOOGLE_SITE_VERIFICATION = ""; // Search Console → HTML tag method → the content="..." value
