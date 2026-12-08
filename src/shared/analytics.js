/* =========================================================
   Conversion tracking for ads (Meta Pixel) and Google Analytics.
   Does nothing until the IDs are set in site.config.js.

   Tracked automatically on both branch pages:
     call button / phone link   → Meta "Contact"       · GA4 "call_click"
     WhatsApp link / button     → Meta "Contact"       · GA4 "whatsapp_click"
     Google Maps / directions   → Meta "FindLocation"  · GA4 "directions_click"
     enquiry form sent          → Meta "Lead"          · GA4 "generate_lead"
   Every event carries { branch: "velachery" | "madipakkam" }.
   ========================================================= */

let BRANCH = "";

function send(metaEvent, gaEvent, extra = {}) {
  const params = { branch: BRANCH, ...extra };
  try {
    window.fbq?.("track", metaEvent, { content_category: BRANCH, ...extra });
    window.gtag?.("event", gaEvent, params);
  } catch {
    /* tracking must never break the site */
  }
}

export function initAnalytics(branch) {
  BRANCH = branch;
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) send("Contact", "call_click", { method: "phone" });
      else if (href.includes("wa.me")) send("Contact", "whatsapp_click", { method: "whatsapp" });
      else if (/maps\.google|google\.com\/maps/.test(href)) send("FindLocation", "directions_click");
    },
    { capture: true }
  );
}

/** Call when the enquiry form successfully opens WhatsApp. */
export function trackLead(goal) {
  send("Lead", "generate_lead", { goal });
}
