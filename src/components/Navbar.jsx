import { useState } from "react";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "story", label: "My Story" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ isScrolled, isLightNav, activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`navbar ${isScrolled ? "is-scrolled" : ""} ${
        isLightNav ? "is-light" : ""
      }`}
    >
      <div className="navbar-inner">
        <a
          href="#hero"
          className="nav-brand"
          onClick={(event) => handleLinkClick(event, "hero")}
        >
          <span className="nav-monogram">K.</span>
          <span className="nav-name">Keerthana</span>
        </a>

        <nav
          className={`nav-links ${mobileOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : ""}
              onClick={(event) => handleLinkClick(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-right-decor">
          <div className="nav-hanging-ornament" aria-hidden="true" title="2026 Edition">
            <span className="ornament-thread" />
            <span className="ornament-charm">✦</span>
          </div>

          <button
            type="button"
            className={`nav-toggle ${mobileOpen ? "is-open" : ""}`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
