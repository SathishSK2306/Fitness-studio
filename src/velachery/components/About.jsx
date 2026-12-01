import { motion } from "framer-motion";
import Reveal from "../../shared/Reveal";
import Counter from "../../shared/Counter";
import SectionHead from "./SectionHead";
import { IMAGES, BRANCH } from "../../data/velachery";

const STATS = [
  { to: BRANCH.reviews, suffix: "+", label: "Google Reviews" },
  { to: 2, suffix: "", label: "Branches in Chennai" },
  { to: 6, suffix: " AM", label: "Doors Open" },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <Reveal from="left" className="about-media">
          <div className="img-frame main">
            <img src={IMAGES.aboutMain} alt="Gym floor with training equipment" loading="lazy" />
          </div>
          <Reveal from="zoom" delay={0.3} className="img-frame small">
            <img src={IMAGES.aboutSmall} alt="Trainer guiding a workout" loading="lazy" />
          </Reveal>
          <motion.div
            className="floating-card"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="fc-num">
              <Counter to={BRANCH.rating} decimals={1} />★
            </span>
            <span className="fc-label">Google Rating</span>
          </motion.div>
        </Reveal>

        <div className="about-text">
          <SectionHead
            eyebrow="About Us"
            title={<>Not a place to grow muscle.<br /><span className="accent">A place to grow discipline.</span></>}
          />
          <Reveal as="p">
            That's how one of our members describes Muscle Markz, and we couldn't say it better. Our Velachery studio
            on 100 Feet Road is where beginners find their rhythm and regulars chase their next PR.
          </Reveal>
          <Reveal as="p" delay={0.1}>
            We're a <strong>women-owned</strong>, <strong>LGBTQ+ friendly</strong> gym. Everyone who walks in gets the
            same thing: a <strong>coach who knows their goal</strong> and keeps them honest about it.
          </Reveal>
          <div className="stats">
            {STATS.map((s, i) => (
              <Reveal key={s.label} className="stat" delay={i * 0.12} whileHover={{ y: -6 }}>
                <span className="stat-num">
                  <Counter to={s.to} />
                  {s.suffix}
                </span>
                <span className="stat-label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
