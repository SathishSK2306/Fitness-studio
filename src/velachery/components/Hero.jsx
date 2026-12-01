import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, Sunrise, HeartHandshake, Star, MapPin } from "lucide-react";
import { BRANCH, IMAGES } from "../../data/velachery";
import { scrollToId } from "../../shared/scroll";
import { EASE } from "../../shared/Reveal";
import Magnetic from "../../shared/Magnetic";

const LINES = [
  { text: "BUILD" },
  { text: "DISCIPLINE.", cls: "accent" },
  { text: "NOT JUST", cls: "outline" },
  { text: "MUSCLE." },
];

export default function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section className="hero" id="home" ref={ref}>
      <motion.div className="hero-bg" style={{ y: bgY }}>
        <motion.img
          src={IMAGES.hero}
          alt=""
          fetchpriority="high"
          initial={{ scale: 1.2 }}
          animate={{ scale: ready ? 1 : 1.2 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
      </motion.div>
      <div className="hero-overlay" />
      <div className="hero-slash" aria-hidden="true" />

      <motion.div className="container hero-content" style={{ y: contentY, opacity: fade }}>
        <motion.div className="hero-tags" {...fadeUp(0.1)}>
          <span className="loc-tag"><MapPin size={14} /> {BRANCH.areaLong}</span>
          <span className="badge">
            <span className="stars" aria-label="5 stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
            </span>
            <span>
              <strong>{BRANCH.rating}</strong> on Google · {BRANCH.reviews}+ reviews
            </span>
          </span>
        </motion.div>

        <h1 className="hero-title">
          <span className="sr-only">Muscle Markz Fitness Studio, Velachery: </span>
          {LINES.map((l, i) => (
            <span className="line" key={l.text}>
              <motion.span
                className={`word ${l.cls ?? ""}`}
                initial={{ y: "110%" }}
                animate={ready ? { y: 0 } : {}}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.1, ease: EASE }}
              >
                {l.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p className="hero-sub" {...fadeUp(0.6)}>
          Muscle Markz Fitness Studio on Velachery 100 Feet Road. Strength, muscle gain and fat loss coaching
          from trainers who treat your progress like their own.
        </motion.p>

        <motion.div className="hero-actions" {...fadeUp(0.75)}>
          <Magnetic>
            <button className="btn btn-primary" onClick={() => scrollToId("contact")}>
              Start Training <ArrowRight size={18} className="arrow" />
            </button>
          </Magnetic>
          <Magnetic>
            <a href={BRANCH.phoneHref} className="btn btn-ghost">
              <Phone size={18} /> {BRANCH.phoneDisplay}
            </a>
          </Magnetic>
        </motion.div>

        <motion.ul className="hero-meta" {...fadeUp(0.9)}>
          <li><Sunrise size={16} /> Opens {BRANCH.opens}</li>
          <li><HeartHandshake size={16} /> Women-owned</li>
          <li><span className="pride" aria-hidden="true" /> LGBTQ+ friendly</li>
        </motion.ul>
      </motion.div>

      <button className="scroll-hint" onClick={() => scrollToId("about")} aria-label="Scroll down">
        <span className="mouse"><span className="wheel" /></span>
      </button>
    </section>
  );
}
