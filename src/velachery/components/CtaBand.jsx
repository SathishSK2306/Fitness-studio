import { Phone, MessageCircle } from "lucide-react";
import Reveal from "../../shared/Reveal";
import Magnetic from "../../shared/Magnetic";
import { BRANCH, waLink } from "../../data/velachery";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <Reveal as="h2">
          Discipline starts <span className="outline-dark">tomorrow, 6 AM.</span>
        </Reveal>
        <Reveal className="cta-actions" delay={0.15}>
          <Magnetic>
            <a href={BRANCH.phoneHref} className="btn btn-dark">
              <Phone size={18} /> Call Now
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={waLink("Hi Muscle Markz Velachery, I'd like to know about membership.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark-outline"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
