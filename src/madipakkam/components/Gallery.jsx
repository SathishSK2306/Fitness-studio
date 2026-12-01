import { useRef } from "react";
import { ArrowLeft, ArrowRight, Instagram } from "lucide-react";
import Reveal from "../../shared/Reveal";
import { BRANCH, IMAGES } from "../../data/madipakkam";

export default function Gallery() {
  const track = useRef(null);
  const nudge = (dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <section className="mp-section mp-gallery" id="gallery">
      <div className="container mp-gallery-head">
        <div>
          <Reveal as="p" className="mp-eyebrow">04 — Inside Madipakkam</Reveal>
          <Reveal as="h2" className="mp-h2" delay={0.05}>
            Take a <em>look around.</em>
          </Reveal>
        </div>
        <div className="mp-gallery-ctrl">
          {BRANCH.instagram && (
            <a href={BRANCH.instagram} target="_blank" rel="noopener noreferrer" className="mp-round" aria-label="Instagram">
              <Instagram size={20} />
            </a>
          )}
          <button className="mp-round" onClick={() => nudge(-1)} aria-label="Previous photos"><ArrowLeft size={20} /></button>
          <button className="mp-round" onClick={() => nudge(1)} aria-label="Next photos"><ArrowRight size={20} /></button>
        </div>
      </div>
      <Reveal>
        <div className="mp-gallery-track" ref={track} tabIndex={0} aria-label="Studio photos, scroll sideways">
          {IMAGES.gallery.map((g, i) => (
            <figure key={g.src} className={`mp-shot ${i % 3 === 1 ? "tall" : ""}`}>
              <img src={g.src} alt={g.alt} loading="lazy" draggable="false" />
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
