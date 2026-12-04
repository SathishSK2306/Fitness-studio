import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Phone, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { BRANCH, NAV_LINKS } from "../../data/madipakkam";
import { otherBranch } from "../../data/branches";
import { scrollToId, lockScroll } from "../../shared/scroll";
import { EASE } from "../../shared/Reveal";

const OTHER = otherBranch(BRANCH.key);

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 30));

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 961px)");
    const onMq = (e) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const go = (id) => {
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <>
      <header className={`mp-nav ${scrolled ? "scrolled" : ""} ${open ? "menu-open" : ""}`}>
        <div className="mp-nav-pill">
          <Logo onClick={() => go("home")} />
          <nav className="mp-links" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a href={OTHER.href} data-branch={OTHER.key} className="mp-branch-link">
            {OTHER.area} branch <ArrowUpRight size={14} />
          </a>
          <a href={BRANCH.phoneHref} className="mp-btn mp-btn-volt mp-btn-sm mp-nav-call">
            <Phone size={15} /> Call
          </a>
          <button
            className="mp-burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mp-menu"
          >
            <span className={open ? "x" : ""} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mp-menu"
            className="mp-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="mp-menu-links">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: EASE }}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.id);
                  }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mp-menu-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              <a href={BRANCH.phoneHref} className="mp-btn mp-btn-volt mp-btn-block">
                <Phone size={18} /> {BRANCH.phoneDisplay}
              </a>
              <a href={OTHER.href} data-branch={OTHER.key} className="mp-menu-branch">
                Also visit our {OTHER.areaLong} branch <ArrowUpRight size={18} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
