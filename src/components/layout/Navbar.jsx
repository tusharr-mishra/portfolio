import { Menu, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../common/BrandIcons.jsx";
import { SITE_CONFIG, NAV_ITEMS } from "../../config/site.js";
import { PROFILE } from "../../data/profile.js";

export default function Navbar({ scrolled, activeNav, drawerOpen, onToggleDrawer, onCloseDrawer }) {
  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#top" className="brand">
            {SITE_CONFIG.brandLabel}
          </a>

          <ul className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={activeNav === item.id ? "active" : ""}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitHubIcon size={17} />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <LinkedInIcon size={16} />
            </a>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={onToggleDrawer}
              aria-label="Toggle navigation menu"
            >
              {drawerOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={onCloseDrawer}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
