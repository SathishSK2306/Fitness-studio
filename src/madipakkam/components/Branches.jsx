import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Reveal from "../../shared/Reveal";
import { BRANCHES } from "../../data/branches";
import { BRANCH } from "../../data/madipakkam";

export default function Branches() {
  return (
    <section className="mp-section mp-branches" id="branches">
      <div className="container">
        <Reveal as="p" className="mp-eyebrow">05 — Our Branches</Reveal>
        <Reveal as="h2" className="mp-h2" delay={0.05}>
          Two studios. <em>One family.</em>
        </Reveal>
        <div className="mp-branch-grid">
          {BRANCHES.map((b, i) => {
            const here = b.key === BRANCH.key;
            return (
              <Reveal key={b.key} delay={i * 0.1}>
                <a href={here ? "#contact" : b.href} data-branch={here ? undefined : b.key} className={`mp-branch ${here ? "here" : ""}`}>
                  <span className="mp-branch-tag">{here ? "You're here" : "Main branch"}</span>
                  <h3>{b.area}</h3>
                  <p><MapPin size={16} /> {b.addressShort}</p>
                  <p><Phone size={16} /> {b.phoneDisplay}</p>
                  <span className="mp-branch-go">
                    {here ? "Contact this branch" : `Visit ${b.area} page`}
                    <ArrowUpRight size={20} />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
