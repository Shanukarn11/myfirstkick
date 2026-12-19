import React from "react";
import { IKF_PROOF_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import styles from "./IkfProofSection.module.css";

export function IkfProofSection() {
  return (
    <Section id="ikf-proof" ariaLabel="IKF Real-World Scale" tone="elevated">
      <div className={styles.header}>
        <span className={styles.eyebrow}>{IKF_PROOF_CONTENT.eyebrow}</span>
        <h2 className={styles.headline}>
          {IKF_PROOF_CONTENT.headlineLine1}
          <span className={styles.teal}>{IKF_PROOF_CONTENT.headlineLine2}</span>
        </h2>
        <p className={styles.subcopy}>{IKF_PROOF_CONTENT.subcopy}</p>
      </div>

      {/* Strong real football/trials photography banner */}
      <div className={styles.photoBanner}>
        <img
          src={`${process.env.PUBLIC_URL}/assets/ikf-trials.jpg`}
          alt="On-ground football trials"
          loading="lazy"
          className={styles.trialsPhoto}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className={styles.photoShade} />
        <div className={styles.scaleOverlay}>
          <div className={styles.bigNum}>{IKF_PROOF_CONTENT.bigNumber}</div>
          <div className={styles.bigLabel}>{IKF_PROOF_CONTENT.bigLabel}</div>
        </div>
      </div>

      {/* 6-step on-ground digital backbone flow */}
      <div className={styles.flowGrid} aria-label="IKF Player Journey">
        {IKF_PROOF_CONTENT.flow.map((step, i) => (
          <div key={step} className={styles.flowNode}>
            <span className={styles.nodeIndex}>0{i + 1}</span>
            <span className={styles.nodeLabel}>{step}</span>
          </div>
        ))}
      </div>

      {/* Verified Club Logos Strip */}
      <div className={styles.clubsBlock}>
        <h3 className={styles.clubsTitle}>{IKF_PROOF_CONTENT.clubHeadline}</h3>
        <div className={styles.logoGrid}>
          {IKF_PROOF_CONTENT.verifiedClubs.map((club, idx) => (
            <div key={`${club}-${idx}`} className={styles.logoSlot}>
              {club}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
