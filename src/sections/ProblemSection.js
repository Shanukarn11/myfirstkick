import React from "react";
import { PROBLEM_CONTENT } from "../data/siteContent";
import { Section } from "../components/ui/Section";
import styles from "./ProblemSection.module.css";

export function ProblemSection() {
  return (
    <Section id="problem" ariaLabel="The Visibility Problem" tone="dark">
      <div className={styles.wrapper}>
        <div className={styles.pitchTexture} aria-hidden="true" />

        <div className={styles.content}>
          <span className={styles.eyebrow}>{PROBLEM_CONTENT.eyebrow}</span>
          <h2 className={styles.headline}>
            {PROBLEM_CONTENT.headlineLine1}
            <span className={styles.mutedLine}>{PROBLEM_CONTENT.headlineLine2}</span>
          </h2>
          <p className={styles.subcopy}>{PROBLEM_CONTENT.subcopy}</p>

          {PROBLEM_CONTENT.showUnverifiedStats && (
            <div className={styles.statsRow}>
              {PROBLEM_CONTENT.unverifiedStats.map((stat) => (
                <div key={stat.label} className={styles.statCard}>
                  <span className={styles.statVal}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className={styles.divider} aria-hidden="true" />
          <p className={styles.questionText}>{PROBLEM_CONTENT.clubQuestion}</p>
        </div>
      </div>
    </Section>
  );
}
