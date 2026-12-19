import React from "react";
import { PILLARS_CONTENT } from "../data/siteContent";
import { Section } from "../components/ui/Section";
import styles from "./EcosystemPillars.module.css";

const PILLAR_ICONS = {
  discover: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </svg>
  ),
  measure: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 19V11M10 19V5M16 19v-7M22 19V8" strokeLinecap="round" />
    </svg>
  ),
  connect: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4" />
    </svg>
  ),
};

export function EcosystemPillars() {
  return (
    <Section id="pillars" ariaLabel="MyFirstKick Ecosystem Pillars" tone="elevated">
      <div className={styles.header}>
        <span className={styles.eyebrow}>{PILLARS_CONTENT.eyebrow}</span>
        <h2 className={styles.headline}>{PILLARS_CONTENT.headline}</h2>
        <p className={styles.subcopy}>{PILLARS_CONTENT.subcopy}</p>
      </div>

      <div className={styles.grid}>
        {PILLARS_CONTENT.pillars.map((pillar, index) => (
          <article key={pillar.id} className={styles.card}>
            <div className={styles.cardTop}>
              <div className={styles.iconBox}>{PILLAR_ICONS[pillar.id]}</div>
              <span className={styles.index}>0{index + 1}</span>
            </div>
            <h3 className={styles.cardTitle}>{pillar.title}</h3>
            <p className={styles.cardDesc}>{pillar.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
