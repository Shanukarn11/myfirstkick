import React from "react";
import { HERO_CONTENT } from "../data/siteContent";
import { Button } from "../components/ui/Button";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section id="hero" aria-label="Hero" className={styles.hero}>
      {/* Full-screen football visual + stadium floodlight atmosphere */}
      <div className={styles.backdrop} aria-hidden="true">
        <img
          src={`${process.env.PUBLIC_URL}/assets/hero-stadium.jpg`}
          alt=""
          className={styles.heroPhoto}
          fetchPriority="high"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className={styles.photoOverlay} />
        <div className={styles.spotlightLeft} />
        <div className={styles.pitchGrid} />
      </div>

      <div className={styles.container}>
        <div className={styles.copyCol}>
          <h1 className={styles.headline}>
            {HERO_CONTENT.headlineLine1}
            <span className={styles.accentLine}>{HERO_CONTENT.headlineLine2}</span>
          </h1>

          <p className={styles.subcopy}>{HERO_CONTENT.subcopy}</p>

          <div className={styles.ctaGroup}>
            <Button href={HERO_CONTENT.primaryCta.href} variant="primary" size="lg">
              {HERO_CONTENT.primaryCta.label}
            </Button>
            <Button
              href={HERO_CONTENT.secondaryCta.href}
              variant="secondary"
              size="lg"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </div>

          <a href={HERO_CONTENT.tertiaryCta.href} className={styles.tertiaryLink}>
            {HERO_CONTENT.tertiaryCta.label} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
