import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { ArrowRight, Phone, Clock, MapPin, Star, Flame, Dumbbell, HeartHandshake } from "lucide-react";
import { BRANCH, IMAGES } from "../../data/madipakkam";
import { scrollToId } from "../../shared/scroll";
import { EASE } from "../../shared/Reveal";

const LINES = [
  { text: "Strong", cls: "solid" },
  { text: "starts", cls: "grad" },
  { text: "here.", cls: "stroke" },
];

const CHIPS = [
  { icon: Flame, label: "Fat-loss plans", cls: "c1" },
  { icon: Dumbbell, label: "Full strength floor", cls: "c2" },
  { icon: HeartHandshake, label: "Women-owned", cls: "c3" },
];

function SpinBadge() {
  const label = "MUSCLE MARKZ • MADIPAKKAM • ";
  return (
    <motion.div
      className="mp-spin"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1, delay: 1, ease: EASE }}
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
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  // cursor spotlight
  const mx = useMotionValue(70);
  const my = useMotionValue(30);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spot = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(139, 92, 246, 0.22), transparent 60%)`;
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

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
    <section className="mp-hero" id="home" ref={ref} onPointerMove={onMove}>
      <div className="mp-aurora" aria-hidden="true">
        <span className="a1" />
        <span className="a2" />
        <span className="a3" />
      </div>
      <motion.div className="mp-spot" style={{ background: spot }} aria-hidden="true" />
      <div className="mp-dots" aria-hidden="true" />

      <div className="container mp-hero-grid">
        <motion.div className="mp-hero-text" style={{ y: textY }}>
          <motion.p className="mp-kicker" {...up(0.05)}>
            <span className="mp-live" /> Madipakkam · Chennai<span className="mp-kicker-open">&nbsp;· Open {BRANCH.opens}</span>
          </motion.p>
          <h1 className="mp-title">
            <span className="sr-only">Muscle Markz Fitness Studio, Madipakkam: </span>
            {LINES.map((l, i) => (
              <span className="mp-line" key={l.text}>
                <motion.span
                  className={l.cls}
                  initial={{ y: "105%", rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease: EASE }}
                >
                  {l.text}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mp-lead" {...up(0.5)}>
            Muscle Markz Fitness Studio in Madipakkam. Personal coaching, honest diet plans and a crew that has your
            back, from your first rep to your best shape.
          </motion.p>
          <motion.div className="mp-actions" {...up(0.65)}>
            <button className="mp-btn mp-btn-volt" onClick={() => scrollToId("contact")}>
              Book a free visit <ArrowRight size={18} className="arrow" />
            </button>
            <a href={BRANCH.phoneHref} className="mp-btn mp-btn-glass">
              <Phone size={17} /> {BRANCH.phoneDisplay}
            </a>
          </motion.div>
        </motion.div>

        <div className="mp-hero-media">
          <motion.div
            className="mp-arch"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
          >
            <div className="mp-arch-inner">
              <motion.img
                src={IMAGES.hero}
                alt="Members training at Muscle Markz Madipakkam"
                fetchpriority="high"
                style={{ y: imgY, scale: 1.18 }}
              />
            </div>
          </motion.div>
          {CHIPS.map(({ icon: Icon, label, cls }, i) => (
            <motion.div
              key={label}
              className={`mp-chip ${cls}`}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.9 + i * 0.15, ease: EASE }}
            >
              <span className="mp-chip-ic"><Icon size={16} /></span>
              {label}
            </motion.div>
          ))}
          {BRANCH.rating && (
            <motion.div className="mp-chip c4" {...up(1.3)}>
              <Star size={16} fill="currentColor" strokeWidth={0} /> <strong>{BRANCH.rating}</strong> on Google
            </motion.div>
          )}
          <SpinBadge />
        </div>
      </div>

      <motion.ul className="container mp-info" {...up(1)}>
        {INFO.map(({ icon: Icon, label, value, href, external }) => {
          const Tag = href ? "a" : "div";
          return (
            <li key={label}>
              <Tag href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="mp-info-ic"><Icon size={18} /></span>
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
