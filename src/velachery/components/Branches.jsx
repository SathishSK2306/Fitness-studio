import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Reveal from "../../shared/Reveal";
import SectionHead from "./SectionHead";
import { BRANCHES } from "../../data/branches";
import { BRANCH } from "../../data/velachery";

export default function Branches() {
  return (
    <section className="section branches" id="branches">
      <div className="container">
        <SectionHead center eyebrow="Our Branches" title={<>Two studios. <span className="accent">One standard.</span></>} />
        <div className="branch-grid">
          {BRANCHES.map((b, i) => {
            const here = b.key === BRANCH.key;
            return (
              <Reveal key={b.key} delay={i * 0.12} from={i ? "right" : "left"}>
                <motion.a
                  href={here ? "#contact" : b.href}
                  data-branch={here ? undefined : b.key}
                  className={`branch-card ${here ? "here" : ""}`}
                  whileHover={{ y: -6 }}
                >
                  <span className="bc-tag">{here ? "You're here" : "Visit branch"}</span>
                  <span className="bc-num">0{i + 1}</span>
                  <h3>{b.area}</h3>
                  <p><MapPin size={16} /> {b.addressShort}</p>
                  <p><Phone size={16} /> {b.phoneDisplay}</p>
                  <span className="bc-go">
                    {here ? "Contact this branch" : `Open ${b.area} page`} <ArrowUpRight size={18} />
                  </span>
                </motion.a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
