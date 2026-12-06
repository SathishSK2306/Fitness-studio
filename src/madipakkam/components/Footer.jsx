import { BRANCH, NAV_LINKS } from "../../data/madipakkam";
import { otherBranch } from "../../data/branches";
import { scrollToId } from "../../shared/scroll";

const OTHER = otherBranch(BRANCH.key);

export default function Footer() {
  return (
    <footer className="mp-footer">
      <div className="container">
        <div className="mp-footer-row">
          <nav aria-label="Footer">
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
            <a href={OTHER.href} data-branch={OTHER.key}>{OTHER.area} branch ↗</a>
          </nav>
          <a href={BRANCH.phoneHref} className="mp-footer-phone">{BRANCH.phoneDisplay}</a>
        </div>
        <p className="mp-wordmark" aria-hidden="true">Muscle Markz</p>
        <p className="mp-copy">
          © {new Date().getFullYear()} {BRANCH.name}. All rights reserved. · Designed &amp; developed by{" "}
          <a href="https://www.aaradhyaeywa.com" target="_blank" rel="noopener" className="mp-credit">Aaradhya Eywa</a>
        </p>
      </div>
    </footer>
  );
}
