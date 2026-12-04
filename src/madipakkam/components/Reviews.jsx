import { Star, ArrowUpRight } from "lucide-react";
import Reveal from "../../shared/Reveal";
import { BRANCH, REVIEWS } from "../../data/madipakkam";

// Hidden until real Google reviews are added to REVIEWS in src/data/madipakkam.js
export default function Reviews() {
  if (!REVIEWS.length) return null;
  return (
    <section className="mp-section mp-reviews" id="reviews">
      <div className="container">
        <Reveal as="p" className="mp-eyebrow">Members</Reveal>
        <Reveal as="h2" className="mp-h2" delay={0.05}>
          In their <em>own words.</em>
        </Reveal>
        <div className="mp-review-grid">
          {REVIEWS.map((r, i) => (
            <Reveal as="blockquote" key={i} className="mp-review" delay={i * 0.1}>
              <span className="mp-review-stars" aria-label="5 stars">
                {[...Array(5)].map((_, k) => <Star key={k} size={16} fill="currentColor" strokeWidth={0} />)}
              </span>
              <p>“{r.text}”</p>
              <footer>— {r.by}</footer>
            </Reveal>
          ))}
        </div>
        <a href={BRANCH.googleReviews} target="_blank" rel="noopener noreferrer" className="mp-btn mp-btn-glass mp-review-more">
          See all reviews on Google <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
