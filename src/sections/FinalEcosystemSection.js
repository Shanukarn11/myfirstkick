import React from "react";
import { FINAL_ECOSYSTEM_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./FinalEcosystemSection.module.css";

const LAYER_ICONS = [
  // Players
  <svg key="players" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="7" r="3.5" />
    <path d="M5 20c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" strokeLinecap="round" />
  </svg>,
  // Digital Football Identity
  <svg key="id" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <circle cx="9" cy="12" r="2.2" />
    <path d="M14 10h4M14 14h3" strokeLinecap="round" />
  </svg>,
  // MyFirstKick + DORS
  <svg key="mfk" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4z" />
    <path d="M9.5 12l2 2 3.5-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Clubs | Academies | Football Associations
  <svg key="clubs" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 20h16M6 20V9l6-4 6 4v11" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 20v-5h4v5" />
  </svg>,
  // Discovery | Trials | Programs | Opportunities
  <svg key="opp" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4l3 2" strokeLinecap="round" />
  </svg>,
];

export function FinalEcosystemSection({ onAction }) {
  return (
    <Section id="ecosystem" ariaLabel="MyFirstKick Ecosystem and Brand Statement" tone="dark">
      {/* Horizontal Glowing Chevron Ecosystem Infographic */}
      <div className={styles.infographicWrap}>
        <div className={styles.ambientGlow} aria-hidden="true" />
        <div className={styles.chevronTrack} role="list" aria-label="Connected Ecosystem">
          {FINAL_ECOSYSTEM_CONTENT.layers.map((layer, idx) => (
            <div
              key={layer.title}
              role="listitem"
              className={`${styles.chevronCard} ${
                layer.sub ? styles.chevronHighlight : ""
              }`}
              style={{ animationDelay: `${idx * 0.25}s` }}
            >
              <span className={styles.glowNode} aria-hidden="true" />
              <div className={styles.iconCircle}>{LAYER_ICONS[idx]}</div>
              <div className={styles.layerTitle}>{layer.title}</div>
              {layer.sub && <div className={styles.layerSub}>{layer.sub}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* 3 Outcomes */}
      <div className={styles.outcomesRow}>
        {FINAL_ECOSYSTEM_CONTENT.outcomes.map((outcome) => (
          <span key={outcome} className={styles.outcomeItem}>
            {outcome}
          </span>
        ))}
      </div>

      {/* Final Brand Statement + Powerful Football Imagery */}
      <div className={styles.finaleCard}>
        <img
          src={`${process.env.PUBLIC_URL}/assets/finale-pitch.jpg`}
          alt="Floodlit football pitch"
          loading="lazy"
          className={styles.finalePhoto}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className={styles.finaleOverlay} />

        <div className={styles.finaleInner}>
          <div className={styles.statementBox}>
            <p className={styles.statementMuted}>
              {FINAL_ECOSYSTEM_CONTENT.statementLine1}
            </p>
            <p className={styles.statementBold}>
              {FINAL_ECOSYSTEM_CONTENT.statementLine2}
            </p>
          </div>

          <h2 className={styles.finalHeadline}>
            {FINAL_ECOSYSTEM_CONTENT.finalHeadline}
          </h2>
          <p className={styles.finalSub}>{FINAL_ECOSYSTEM_CONTENT.finalSub}</p>
          <div className={styles.roleButtons}>
            {FINAL_ECOSYSTEM_CONTENT.roles.map((role, idx) => (
              <Button
                key={role}
                variant={idx === 0 ? "primary" : "secondary"}
                size="md"
                onClick={() => onAction?.("join", role)}
              >
                {role}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
