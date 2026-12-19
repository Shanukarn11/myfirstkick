import React from "react";
import logo from "../../assets/images/logo.png";
import { NAV_LINKS } from "../../data/siteContent";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandCol}>
          <img src={logo} alt="MyFirstKick" className={styles.logo} />
          <p className={styles.tagline}>
            Digital infrastructure making football talent discoverable,
            measurable, and comparable.
          </p>
        </div>

        <div className={styles.linksCol}>
          <span className={styles.colTitle}>Platform</span>
          <div className={styles.linkGrid}>
            {NAV_LINKS.map((item) => (
              <a key={item.label} href={item.href} className={styles.link}>
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.contactCol}>
          <span className={styles.colTitle}>Contact</span>
          <a href="mailto:firstkickanalytics@gmail.com" className={styles.link}>
            firstkickanalytics@gmail.com
          </a>
          <span className={styles.meta}>First Kick Analytics Private Limited</span>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} MyFirstKick. All rights reserved.</span>
        <span>DISCOVER · MEASURE · CONNECT</span>
      </div>
    </footer>
  );
}
