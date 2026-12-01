import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "../../shared/Reveal";

const STATEMENT =
  "Muscle Markz Madipakkam is your neighbourhood strength studio. No intimidation, no ego. Just solid equipment, coaches who know your name, and a plan that takes you from day one to the strongest version of you.";

const STATS = [
  { num: "6 AM", label: "Doors open" },
  { num: "1:1", label: "Personal coaching" },
  { num: "02", label: "Branches in Chennai" },
];

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mp-word">
      {children}{" "}
    </motion.span>
  );
}

export default function Studio() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = STATEMENT.split(" ");

  return (
    <section className="mp-section mp-studio" id="studio">
      <div className="container">
        <Reveal as="p" className="mp-eyebrow">01 — The Studio</Reveal>
        <p className="mp-statement" ref={ref}>
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>
        <div className="mp-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="mp-stat" delay={i * 0.1}>
              <span className="mp-stat-num">{s.num}</span>
              <span className="mp-stat-label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
