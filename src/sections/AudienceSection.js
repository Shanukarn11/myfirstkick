import React from "react";
import { AUDIENCE_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./AudienceSection.module.css";

export function AudienceSection({ onAction }) {
  return (
    <Section id="who-mfk-is-for" ariaLabel="Who MyFirstKick Is For" tone="dark">
      <div className={styles.header}>
        <span className={styles.eyebrow}>{AUDIENCE_CONTENT.eyebrow}</span>
        <h2 className={styles.headline}>{AUDIENCE_CONTENT.headline}</h2>
      </div>

      <div className={styles.grid}>
        {AUDIENCE_CONTENT.cards.map((card, i) => (
          <article key={card.id} className={styles.card}>
            <div>
              <span className={styles.index}>0{i + 1}</span>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.description}</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onAction?.("join", card.title)}
              className={styles.cardBtn}
            >
              {card.cta}
            </Button>
          </article>
        ))}
      </div>
    </Section>
  );
}
