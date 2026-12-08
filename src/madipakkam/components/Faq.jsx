import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal, { EASE } from "../../shared/Reveal";
import { FAQ } from "../../data/faq";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mp-section mp-faq" id="faq">
      <div className="container mp-faq-grid">
        <div>
          <Reveal as="p" className="mp-eyebrow">FAQ</Reveal>
          <Reveal as="h2" className="mp-h2" delay={0.05}>
            Good <em>questions.</em>
          </Reveal>
          <Reveal as="p" className="mp-sub" delay={0.1}>
            Everything people ask before their first visit to Muscle Markz Madipakkam.
          </Reveal>
        </div>
        <div className="mp-faq-list">
          {FAQ.madipakkam.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05} className={`mp-faq-item ${isOpen ? "open" : ""}`}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`mfaq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {f.q}
                    <motion.span className="mp-faq-icon" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.35, ease: EASE }}>
                      <Plus size={20} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`mfaq-${i}`}
                      className="mp-faq-a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
