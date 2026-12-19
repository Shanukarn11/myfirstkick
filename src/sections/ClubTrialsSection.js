import React from "react";
import { CLUB_TRIALS_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./ClubTrialsSection.module.css";

export function ClubTrialsSection({ onAction }) {
  return (
    <Section id="club-trials" ariaLabel="Club Trials" tone="default">
      <div className={styles.header}>
        <span className={styles.eyebrow}>{CLUB_TRIALS_CONTENT.eyebrow}</span>
        <h2 className={styles.headline}>
          {CLUB_TRIALS_CONTENT.headlineLine1}
          <span className={styles.teal}>{CLUB_TRIALS_CONTENT.headlineLine2}</span>
        </h2>
      </div>

      <div className={styles.splitGrid}>
        <div className={styles.panel}>
          <span className={styles.panelTag}>01 · SCOUTING</span>
          <h3 className={styles.panelTitle}>{CLUB_TRIALS_CONTENT.discoverTitle}</h3>
          <ul className={styles.list}>
            {CLUB_TRIALS_CONTENT.discoverItems.map((item) => (
              <li key={item}>
                <span className={styles.bullet} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.panel} ${styles.panelAccent}`}>
          <span className={styles.panelTag}>02 · OPERATIONS</span>
          <h3 className={styles.panelTitle}>{CLUB_TRIALS_CONTENT.trialsTitle}</h3>
          <ul className={styles.list}>
            {CLUB_TRIALS_CONTENT.trialsItems.map((item) => (
              <li key={item}>
                <span className={styles.bullet} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.ctaWrap}>
        <Button variant="primary" size="lg" onClick={() => onAction?.("join", "Club")}>
          {CLUB_TRIALS_CONTENT.cta}
        </Button>
      </div>
    </Section>
  );
}
