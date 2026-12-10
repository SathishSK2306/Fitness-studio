// ONE place for the domains and marketing IDs. Used by vite.config.js to
// write SEO tags, sitemap.xml, robots.txt and the tracking scripts.

// Two separate websites, built from this one repo (two Vercel projects):
//   Velachery  → SITE_URL        (Vercel project 1, no env var needed)
//   Madipakkam → MADIPAKKAM_URL  (Vercel project 2, env var SITE=madipakkam)
export const SITE_URL = "https://www.musclemarkz.com";
export const MADIPAKKAM_URL = "https://madipakkam.musclemarkz.com";

// Paste IDs here to switch tracking on. Leave "" to keep it off.
// The same Pixel / GA4 property can be used for both sites.
export const META_PIXEL_ID = ""; //            Meta Events Manager → Data sources → Pixel ID (digits only)
export const GA4_ID = ""; //                   Google Analytics → Admin → Data streams → "G-XXXXXXX"

// Search Console verification. Each website is its own Search Console property.
export const GOOGLE_SITE_VERIFICATION = ""; //            for www.musclemarkz.com
export const GOOGLE_SITE_VERIFICATION_MADIPAKKAM = ""; // for madipakkam.musclemarkz.com
