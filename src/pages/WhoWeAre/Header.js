import React, { useState } from "react";
import logo from "../../assets/images/logo.png";

const NAV_ITEMS = [
  { label: "Home", href: "#banner" },
  { label: "Who We Are", href: "#whoweare" },
  { label: "What We Do", href: "#showcase" },
  { label: "For Players", href: "#journey" },
  { label: "For Clubs", href: "#forclubs" },
  { label: "Partners", href: "#partners" },
  { label: "Get in Touch", href: "#kickoff" },
];

const MOBILE_EXTRA_ITEMS = [
  { label: "Terms", href: "#terms" },
  { label: "Refund", href: "#refund" },
  { label: "Shipping", href: "#shipping" },
];

const Header = ({ activeSection = "banner", onSelectPolicy }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handlePolicyClick = (href) => {
    if (onSelectPolicy) {
      const key = href.replace("#", "");
      if (key === "terms" || key === "refund" || key === "shipping") {
        onSelectPolicy(key);
      }
    }
  };

  return (
    <header className="main-header">
      <div className="mfk-utility-bar">
        <div className="mfk-utility-inner">
          <span className="mfk-utility-tagline">Connecting Football Talent With Opportunity</span>
          <div className="mfk-utility-links">
            <a href="#terms" onClick={() => handlePolicyClick("#terms")}>Terms</a>
            <a href="#refund" onClick={() => handlePolicyClick("#refund")}>Refund</a>
            <a href="#shipping" onClick={() => handlePolicyClick("#shipping")}>Shipping</a>
          </div>
        </div>
      </div>

      <div className="header-container">
        <a href="#banner" className="mfk-header-logo" aria-label="MyFirstKick Home">
          <img src={logo} alt="MyFirstKick Logo" />
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href.slice(1) ? "active" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mfk-header-actions">
          <a
            href="https://app.myfirstkick.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mfk-nav-cta"
          >
            Sign Up / Login
          </a>

          <button
            type="button"
            className="mfk-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <nav
        className={`mfk-mobile-drawer ${menuOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
      >
        {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeSection === item.href.slice(1) ? "active" : undefined}
            onClick={() => {
              handlePolicyClick(item.href);
              setMenuOpen(false);
            }}
          >
            {item.label}
          </a>
        ))}
        <a
          href="https://app.myfirstkick.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mfk-mobile-cta"
          onClick={() => setMenuOpen(false)}
        >
          Sign Up / Login
        </a>
      </nav>
    </header>
  );
};

export default Header;
