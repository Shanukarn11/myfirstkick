import React from "react";
import { DORS_REVEAL_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./DorsRevealSection.module.css";

export function DorsRevealSection() {
  return (
    <Section id="dors-reveal" ariaLabel="DORS Reveal" tone="dark" className={styles.stage}>
      <div className={styles.glowOrb} aria-hidden="true" />

      <div className={styles.leadIn}>
        <p className={styles.leadLine}>{DORS_REVEAL_CONTENT.leadLine1}</p>
        <p className={styles.leadSub}>
          {DORS_REVEAL_CONTENT.leadSub}{" "}
          <span className={styles.leadQuestion}>{DORS_REVEAL_CONTENT.leadQuestion}</span>
        </p>
      </div>

      {/* Wide Horizontal DORS Reveal Card */}
      <div className={styles.revealCard}>
        <div className={styles.brandCol}>
          <div className={styles.orbitRing} aria-hidden="true" />
          <div className={styles.dorsBadge}>{DORS_REVEAL_CONTENT.acronym}</div>
          <p className={styles.fullName}>{DORS_REVEAL_CONTENT.fullName}</p>
        </div>

        <div className={styles.copyCol}>
          <h2 className={styles.tagline}>
            {DORS_REVEAL_CONTENT.taglineLine1}{" "}
            <span className={styles.teal}>{DORS_REVEAL_CONTENT.taglineLine2}</span>
          </h2>
          <p className={styles.desc}>{DORS_REVEAL_CONTENT.description}</p>
          <div>
            <Button href="#dors-tester" variant="primary" size="lg">
              {DORS_REVEAL_CONTENT.cta}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
