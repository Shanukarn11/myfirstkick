import React from "react";
import { OPPORTUNITIES_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./OpportunitiesSection.module.css";

export function OpportunitiesSection({ onAction }) {
  return (
    <Section id="opportunities" ariaLabel="Football Opportunities" tone="elevated">
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>{OPPORTUNITIES_CONTENT.eyebrow}</span>
          <h2 className={styles.headline}>{OPPORTUNITIES_CONTENT.headline}</h2>
        </div>

        <div className={styles.ctaRow}>
          <Button
            variant="primary"
            size="md"
            onClick={() => onAction?.("join", "Player")}
          >
            {OPPORTUNITIES_CONTENT.primaryCta}
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => onAction?.("join", "Club / Organizer")}
          >
            {OPPORTUNITIES_CONTENT.secondaryCta}
          </Button>
        </div>
      </div>

      <div className={styles.grid}>
        {OPPORTUNITIES_CONTENT.categories.map((cat, idx) => (
          <article key={cat.title} className={styles.card}>
            <span className={styles.tag}>0{idx + 1}</span>
            <h3 className={styles.title}>{cat.title}</h3>
          </article>
        ))}
      </div>
    </Section>
  );
}
