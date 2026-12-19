import React, { useState, useEffect } from "react";
import logo from "../../assets/images/logo.png";
import { NAV_LINKS } from "../../data/siteContent";
import { Button } from "../ui/Button";
import styles from "./Navbar.module.css";

export function Navbar({ onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.brand} aria-label="MyFirstKick Home">
          <img src={logo} alt="MyFirstKick" className={styles.logo} />
        </a>

        <nav className={styles.desktopNav} aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.label} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.loginBtn}
            onClick={() => onOpenAuth?.("login")}
          >
            Login
          </button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => onOpenAuth?.("join")}
          >
            Join MFK
          </Button>
          <button
            type="button"
            className={styles.hamburger}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileDrawer}>
          <nav className={styles.mobileNav} aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={styles.mobileLink}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <div className={styles.mobileActions}>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAuth?.("login");
                }}
              >
                Login
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAuth?.("join");
                }}
              >
                Join MFK
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
