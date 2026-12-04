import { ArrowRight } from "lucide-react";
import Reveal from "../../shared/Reveal";
import { PROGRAMS, IMAGES } from "../../data/madipakkam";
import { scrollToId } from "../../shared/scroll";

// Glass card whose border + inner glow follow the cursor.
function Card({ p, i }) {
  const Icon = p.icon;
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  const feature = i === 0;
  return (
    <Reveal as="article" from="zoom" delay={(i % 3) * 0.08} className={`mp-card ${feature ? "feature" : ""}`} onPointerMove={onMove}>
      {feature && <img className="mp-card-bg" src={IMAGES.programFeature} alt="" loading="lazy" />}
      <div className="mp-card-body">
        <div className="mp-card-top">
          <span className="mp-card-ic"><Icon size={22} /></span>
          <span className="mp-card-num">0{i + 1}</span>
        </div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <div className="mp-tags">
          {p.tags.map((t) => <span key={t}>{t}</span>)}
        </div>
      </div>
    </Reveal>
  );
}

export default function Programs() {
  return (
    <section className="mp-section mp-programs" id="programs">
      <div className="container">
        <div className="mp-head">
          <div>
            <Reveal as="p" className="mp-eyebrow">02 — Programs</Reveal>
            <Reveal as="h2" className="mp-h2" delay={0.05}>
              Pick a goal. <em>We build the plan.</em>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mp-head-side">
            <p className="mp-sub">Every program comes with coaching on the floor and a diet plan that fits Chennai food and your routine.</p>
            <button className="mp-btn mp-btn-glass" onClick={() => scrollToId("contact")}>
              Ask about a program <ArrowRight size={18} className="arrow" />
            </button>
          </Reveal>
        </div>
        <div className="mp-bento">
          {PROGRAMS.map((p, i) => <Card key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
