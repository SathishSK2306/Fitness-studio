import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star, ArrowUpRight } from "lucide-react";
import Reveal from "../../shared/Reveal";
import SectionHead from "./SectionHead";
import { BRANCH, REVIEWS } from "../../data/velachery";
import { EASE } from "../../shared/Reveal";

const Stars = ({ size = 16 }) => (
  <span className="stars" aria-label="5 stars">
    {[...Array(5)].map((_, i) => <Star key={i} size={size} fill="currentColor" strokeWidth={0} />)}
  </span>
);

export default function Reviews() {
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback((next, d) => {
    setState(([i]) => [((next ?? i + d) + REVIEWS.length) % REVIEWS.length, d]);
  }, []);

  useEffect(() => {
    if (paused || reduce || REVIEWS.length < 2) return;
    const t = setInterval(() => go(null, 1), 5500);
    return () => clearInterval(t);
  }, [paused, reduce, go, index]);

  const r = REVIEWS[index];

  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <SectionHead center eyebrow="Testimonials" title={<>What our <span className="accent">members say</span></>}>
          <Reveal className="rating-big" delay={0.2}>
            <span className="rb-num">{BRANCH.rating}</span>
            <div>
              <Stars size={20} />
              <span className="rb-sub">Based on {BRANCH.reviews} Google reviews</span>
            </div>
          </Reveal>
        </SectionHead>

        <Reveal className="review-slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="review-stage">
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.blockquote
                key={index}
                className="review-card"
                custom={dir}
                variants={{
                  enter: (d) => ({ opacity: 0, x: d * 80 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d) => ({ opacity: 0, x: d * -80 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: EASE }}
                drag={REVIEWS.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(null, 1);
                  else if (info.offset.x > 60) go(null, -1);
                }}
              >
                <Quote className="review-quote" size={56} />
                <Stars />
                <p>“{r.text}”</p>
                <footer>— {r.by}</footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {REVIEWS.length > 1 && (
          <div className="slider-controls">
            <button className="slider-arrow" onClick={() => go(null, -1)} aria-label="Previous review">
              <ChevronLeft size={20} />
            </button>
            <div className="slider-dots" role="tablist">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Review ${i + 1}`}
                  className={i === index ? "active" : ""}
                  onClick={() => go(i, i > index ? 1 : -1)}
                />
              ))}
            </div>
            <button className="slider-arrow" onClick={() => go(null, 1)} aria-label="Next review">
              <ChevronRight size={20} />
            </button>
          </div>
          )}
          <div className="center review-more">
            <a href={BRANCH.googleReviews} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Read all {BRANCH.reviews} reviews on Google <ArrowUpRight size={18} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
