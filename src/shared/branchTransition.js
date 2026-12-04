/* =========================================================
   Smooth hand-off between the Velachery and Madipakkam pages.

   1. Clicking any <a data-branch="..."> slides in a full-screen
      curtain in the DESTINATION branch's colours, then navigates.
   2. The destination page starts with an identical "boot" screen
      (inline in its index.html, so it shows instantly) which is
      faded out only once React has rendered and the fonts are ready.
   Result: no flash of plain text or half-loaded fonts.
   ========================================================= */

const LEAVE_MS = 520;

export function initBranchTransitions() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest?.("a[data-branch]");
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    const curtain = document.createElement("div");
    curtain.className = `boot boot-${link.dataset.branch} curtain`;
    curtain.setAttribute("aria-hidden", "true");
    curtain.innerHTML = '<span class="boot-mark">M</span><span class="boot-bar"><i></i></span>';
    document.body.appendChild(curtain);
    requestAnimationFrame(() => requestAnimationFrame(() => curtain.classList.add("in")));
    setTimeout(() => {
      window.location.href = link.href;
    }, LEAVE_MS);
  });

  // Start downloading the other branch page as soon as someone hovers/touches its link.
  const warm = (e) => {
    const link = e.target.closest?.("a[data-branch]");
    if (!link || link.dataset.warmed) return;
    link.dataset.warmed = "1";
    const l = document.createElement("link");
    l.rel = "prefetch";
    l.href = link.href;
    document.head.appendChild(l);
  };
  document.addEventListener("pointerover", warm, { passive: true });
  document.addEventListener("touchstart", warm, { passive: true });

  // Back/forward cache: the old page comes back with its curtain still down — lift it.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) document.querySelectorAll(".curtain").forEach((n) => n.remove());
  });
}

/** Fade out the inline boot screen once the app has painted and fonts are loaded (max ~1.8s). */
export function hideBoot() {
  const boot = document.getElementById("boot");
  if (!boot) return;
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const cap = new Promise((r) => setTimeout(r, 1800));
  Promise.race([fonts, cap]).then(() =>
    requestAnimationFrame(() => {
      boot.classList.add("out");
      setTimeout(() => boot.remove(), 700);
    })
  );
}
