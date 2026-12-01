import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "../../shared/Reveal";
import { STEPS } from "../../data/madipakkam";

export default function Steps() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section className="mp-section mp-steps" id="start">
      <div className="container">
        <Reveal as="p" className="mp-eyebrow light">03 — Get Started</Reveal>
        <Reveal as="h2" className="mp-h2 light" delay={0.05}>
          Three steps to <em>your first rep.</em>
        </Reveal>
        <div className="mp-steps-row" ref={ref}>
          <div className="mp-steps-line" aria-hidden="true">
            <motion.span style={{ scaleX: line }} />
          </div>
          {STEPS.map((s, i) => (
            <Reveal key={s.title} className="mp-step" delay={i * 0.15}>
              <span className="mp-step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
