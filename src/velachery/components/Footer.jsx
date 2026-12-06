import { Instagram, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";
import { BRANCH, NAV_LINKS } from "../../data/velachery";
import { scrollToId } from "../../shared/scroll";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo onClick={() => scrollToId("home")} />
        <nav className="footer-links" aria-label="Footer">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(l.id);
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="socials">
          {BRANCH.instagram && (
            <a href={BRANCH.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
          )}
          <a href={BRANCH.phoneHref} aria-label="Call"><Phone size={20} /></a>
          <a href={BRANCH.mapsLink} target="_blank" rel="noopener noreferrer" aria-label="Directions"><MapPin size={20} /></a>
        </div>
      </div>
      <p className="copyright">
        © {new Date().getFullYear()} {BRANCH.name}. All rights reserved. · Designed &amp; developed by{" "}
        <a href="https://www.aaradhyaeywa.com" target="_blank" rel="noopener" className="credit">Aaradhya Eywa</a>
      </p>
    </footer>
  );
}
