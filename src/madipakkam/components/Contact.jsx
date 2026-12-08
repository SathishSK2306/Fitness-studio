import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, Clock, Instagram, ArrowRight } from "lucide-react";
import Reveal from "../../shared/Reveal";
import { trackLead } from "../../shared/analytics";
import { BRANCH, GOALS, waLink } from "../../data/madipakkam";

const INFO = [
  { icon: MapPin, label: "Address", value: BRANCH.address, href: BRANCH.mapsLink, external: true },
  { icon: Phone, label: "Phone", value: BRANCH.phoneDisplay, href: BRANCH.phoneHref },
  { icon: Clock, label: "Timings", value: `Opens at ${BRANCH.opens}`, note: BRANCH.hoursNote },
  BRANCH.instagram && { icon: Instagram, label: "Instagram", value: BRANCH.instagramHandle, href: BRANCH.instagram, external: true },
].filter(Boolean);

export default function Contact() {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");
  const [error, setError] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !goal) {
      setError(true);
      return;
    }
    setError(false);
    const msg = `Hi Muscle Markz Madipakkam! I'm ${name.trim()}. I'm interested in ${goal.toLowerCase()}. Could you share membership details?`;
    window.open(waLink(msg), "_blank", "noopener");
    trackLead(goal);
    setSent(true);
    setName("");
    setGoal("");
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="mp-section mp-contact" id="contact">
      <div className="container">
        <Reveal as="p" className="mp-eyebrow light">06 — Visit Madipakkam</Reveal>
        <Reveal as="h2" className="mp-h2 light" delay={0.05}>
          Your first session <em>is on us.</em>
        </Reveal>

        <div className="mp-contact-grid">
          <div>
            <ul className="mp-contact-list">
              {INFO.map(({ icon: Icon, label, value, href, external, note }, i) => {
                const Tag = href ? "a" : "div";
                return (
                  <Reveal as="li" key={label} delay={i * 0.06}>
                    <Tag href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <Icon size={20} />
                      <span>
                        <small>{label}</small>
                        {value}
                        {note && <em>{note}</em>}
                      </span>
                    </Tag>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal as="form" className="mp-form" onSubmit={submit} noValidate>
              <label className={error && !name.trim() ? "bad" : ""}>
                <span>Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Karthik" />
              </label>
              <fieldset className={error && !goal ? "bad" : ""}>
                <legend>Your goal</legend>
                <div className="mp-chips">
                  {GOALS.map((g) => (
                    <button type="button" key={g} className={goal === g ? "on" : ""} aria-pressed={goal === g} onClick={() => setGoal(g)}>
                      {g}
                    </button>
                  ))}
                </div>
              </fieldset>
              <motion.button type="submit" className="mp-btn mp-btn-volt mp-btn-block" whileTap={{ scale: 0.97 }}>
                Send on WhatsApp <ArrowRight size={18} className="arrow" />
              </motion.button>
              <AnimatePresence mode="wait">
                {(error || sent) && (
                  <motion.p
                    key={sent ? "ok" : "bad"}
                    className={`mp-note ${sent ? "ok" : "bad"}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                  >
                    {sent ? "Opening WhatsApp…" : "Please add your name and pick a goal."}
                  </motion.p>
                )}
              </AnimatePresence>
            </Reveal>
          </div>

          <Reveal className="mp-map" from="zoom">
            <iframe
              title="Map showing Muscle Markz Fitness Studio, Madipakkam"
              src={BRANCH.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
