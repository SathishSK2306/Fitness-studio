import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Phone, Clock, MapPin, Star } from "lucide-react";
import { BRANCH, IMAGES } from "../../data/madipakkam";
import { scrollToId } from "../../shared/scroll";
import { EASE } from "../../shared/Reveal";

const LINES = [
  { text: "Strong" },
  { text: "starts", cls: "hl" },
  { text: "here." },
];

function SpinBadge() {
  const label = "MUSCLE MARKZ • MADIPAKKAM • ";
  return (
    <motion.div
      className="mp-spin"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
    >
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="mp-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text>
          <textPath href="#mp-circle" textLength="286" lengthAdjust="spacing">{label}</textPath>
        </text>
      </svg>
      <span className="mp-spin-core">M</span>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const smallY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  const up = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  const INFO = [
    { icon: Clock, label: "Opens", value: BRANCH.opens },
    { icon: Phone, label: "Call", value: BRANCH.phoneDisplay, href: BRANCH.phoneHref },
    { icon: MapPin, label: "Find us", value: BRANCH.addressShort, href: BRANCH.mapsLink, external: true },
  ];

  return (
    <section className="mp-hero" id="home" ref={ref}>
      <div className="container mp-hero-grid">
        <div className="mp-hero-text">
          <motion.p className="mp-kicker" {...up(0.05)}>
            <span className="mp-live" /> Madipakkam · Chennai
          </motion.p>
          <h1 className="mp-title">
            <span className="sr-only">Muscle Markz Fitness Studio, Madipakkam: </span>
            {LINES.map((l, i) => (
              <span className="mp-line" key={l.text}>
                <motion.span
                  className={l.cls}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.1 + i * 0.1, ease: EASE }}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mp-lead" {...up(0.45)}>
            Muscle Markz Fitness Studio in Madipakkam. Personal coaching, honest diet plans and a studio that feels
            like it's on your side, from your first day to your best day.
          </motion.p>
          <motion.div className="mp-actions" {...up(0.6)}>
            <button className="mp-btn mp-btn-accent" onClick={() => scrollToId("contact")}>
              Book a free visit <ArrowRight size={18} className="arrow" />
            </button>
            <a href={BRANCH.phoneHref} className="mp-btn mp-btn-line">
              <Phone size={17} /> {BRANCH.phoneDisplay}
            </a>
          </motion.div>
        </div>

        <div className="mp-hero-media">
          <motion.div
            className="mp-hero-img"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 28px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
            transition={{ duration: 1.3, delay: 0.15, ease: EASE }}
          >
            <motion.img src={IMAGES.hero} alt="Members training at Muscle Markz Madipakkam" fetchpriority="high" style={{ y: imgY, scale: 1.15 }} />
          </motion.div>
          <motion.div
            className="mp-hero-img-sm"
            style={{ y: smallY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
          >
            <img src={IMAGES.heroSmall} alt="" />
          </motion.div>
          <SpinBadge />
          {BRANCH.rating && (
            <motion.div className="mp-rating-chip" {...up(1)}>
              <Star size={16} fill="currentColor" strokeWidth={0} />
              <strong>{BRANCH.rating}</strong> Google
            </motion.div>
          )}
        </div>
      </div>

      <motion.ul className="container mp-info" {...up(0.9)}>
        {INFO.map(({ icon: Icon, label, value, href, external }) => {
          const Tag = href ? "a" : "div";
          return (
            <li key={label}>
              <Tag href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <Icon size={20} />
                <span>
                  <small>{label}</small>
                  {value}
                </span>
              </Tag>
            </li>
          );
        })}
      </motion.ul>
    </section>
  );
}
