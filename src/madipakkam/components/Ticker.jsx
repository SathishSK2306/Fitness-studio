import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { TICKER } from "../../data/madipakkam";

/** Two giant scrolling rows that lean with your scroll speed. */
export default function Ticker() {
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const skew = useTransform(velocity, [-2000, 0, 2000], [8, 0, -8], { clamp: true });
  const row = [...TICKER, ...TICKER];

  return (
    <div className="mp-ticker" aria-hidden="true">
      <motion.div className="mp-ticker-row" style={{ skewX: skew }}>
        <div className="mp-ticker-track">
          {row.map((t, i) => (
            <span key={i} className="grad">{t}<i>✦</i></span>
          ))}
        </div>
      </motion.div>
      <motion.div className="mp-ticker-row rev" style={{ skewX: skew }}>
        <div className="mp-ticker-track">
          {row.map((t, i) => (
            <span key={i} className="stroke">{t}<i>✦</i></span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
