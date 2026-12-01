import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import Reveal from "../../shared/Reveal";
import { EASE } from "../../shared/Reveal";
import { PROGRAMS } from "../../data/madipakkam";
import { scrollToId } from "../../shared/scroll";

export default function Programs() {
  const [open, setOpen] = useState(0);

  return (
    <section className="mp-section mp-programs" id="programs">
      <div className="container mp-programs-grid">
        <div className="mp-programs-head">
          <Reveal as="p" className="mp-eyebrow">02 — Programs</Reveal>
          <Reveal as="h2" className="mp-h2" delay={0.05}>
            Pick a goal.<br />We'll build <em>the plan.</em>
          </Reveal>
          <Reveal as="p" className="mp-sub" delay={0.1}>
            Every program comes with coaching on the floor and a diet plan that fits Chennai food and your routine.
          </Reveal>
          <Reveal delay={0.15}>
            <button className="mp-btn mp-btn-ink" onClick={() => scrollToId("contact")}>
              Ask about a program <ArrowRight size={18} className="arrow" />
            </button>
          </Reveal>
        </div>

        <ul className="mp-acc">
          {PROGRAMS.map((p, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={p.title} delay={i * 0.05} className={`mp-acc-item ${isOpen ? "open" : ""}`}>
                <button
                  className="mp-acc-btn"
                  aria-expanded={isOpen}
                  aria-controls={`prog-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="mp-acc-num">0{i + 1}</span>
                  <span className="mp-acc-title">{p.title}</span>
                  <motion.span className="mp-acc-icon" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease: EASE }}>
                    <Plus size={22} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`prog-${i}`}
                      className="mp-acc-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <div className="mp-acc-inner">
                        <p>{p.text}</p>
                        <div className="mp-tags">
                          {p.tags.map((t) => <span key={t}>{t}</span>)}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
