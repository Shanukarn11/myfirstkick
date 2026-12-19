import React, { useState } from "react";
import { PLAYER_IDENTITY_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./PlayerIdentitySection.module.css";

export function PlayerIdentitySection({ onAction }) {
  const [activeTabId, setActiveTabId] = useState(PLAYER_IDENTITY_CONTENT.tabs[0].id);
  const activeTab =
    PLAYER_IDENTITY_CONTENT.tabs.find((t) => t.id === activeTabId) ||
    PLAYER_IDENTITY_CONTENT.tabs[0];

  return (
    <Section id="player-identity" ariaLabel="Player Identity" tone="default">
      <div className={styles.topRow}>
        <div>
          <span className={styles.eyebrow}>{PLAYER_IDENTITY_CONTENT.eyebrow}</span>
          <h2 className={styles.headline}>
            {PLAYER_IDENTITY_CONTENT.headlineLine1}
            <span className={styles.teal}>{PLAYER_IDENTITY_CONTENT.headlineLine2}</span>
          </h2>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => onAction?.("join", "Player")}
        >
          {PLAYER_IDENTITY_CONTENT.cta}
        </Button>
      </div>

      {/* Interactive MFK Player-Profile Interface */}
      <div className={styles.deviceFrame}>
        <div className={styles.profileHeader}>
          <div className={styles.identityLeft}>
            <div className={styles.avatar}>A</div>
            <div>
              <div className={styles.playerTitle}>PLAYER A</div>
              <div className={styles.playerSub}>MFK ID #48291 · U17 · Central Midfielder</div>
            </div>
          </div>
          <div className={styles.dorsPill}>
            <span>DORS</span>
            <strong>74</strong>
          </div>
        </div>

        <div className={styles.tabBar} role="tablist" aria-label="Player Profile Sections">
          {PLAYER_IDENTITY_CONTENT.tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tabBtn} ${isActive ? styles.tabActive : ""}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className={styles.tabPanel} role="tabpanel">
          <div className={styles.panelMeta}>
            <h3 className={styles.panelTitle}>{activeTab.title}</h3>
            <p className={styles.panelSummary}>{activeTab.summary}</p>
          </div>
          <div className={styles.highlightGrid}>
            {activeTab.highlights.map((item) => (
              <div key={item.k} className={styles.highlightCard}>
                <span className={styles.hlKey}>{item.k}</span>
                <span className={styles.hlVal}>{item.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5-step Journey Strip */}
      <div className={styles.journeyStrip} aria-label="Player Journey">
        {PLAYER_IDENTITY_CONTENT.journeySteps.map((step, i) => (
          <React.Fragment key={step}>
            <span className={styles.journeyStep}>{step}</span>
            {i < PLAYER_IDENTITY_CONTENT.journeySteps.length - 1 && (
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </Section>
  );
}
