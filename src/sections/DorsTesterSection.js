import React, { useState } from "react";
import { DORS_TESTER_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./DorsTesterSection.module.css";

export function DorsTesterSection({ onRequestDemo }) {
  const [selectedCtx, setSelectedCtx] = useState(DORS_TESTER_CONTENT.contexts[0].id);
  const activeContext =
    DORS_TESTER_CONTENT.contexts.find((c) => c.id === selectedCtx) ||
    DORS_TESTER_CONTENT.contexts[0];

  return (
    <Section id="dors-tester" ariaLabel="DORS Interactive Teaser" tone="elevated">
      <div className={styles.grid}>
        {/* Left: Player Card + Score */}
        <div className={styles.scoreCard}>
          <div className={styles.playerTag}>CONTROLLED DORS TEASER</div>
          <h3 className={styles.playerName}>{DORS_TESTER_CONTENT.player.name}</h3>
          <p className={styles.playerMeta}>{DORS_TESTER_CONTENT.player.meta}</p>

          <div className={styles.scoreRing}>
            <span className={styles.scorePrefix}>DORS</span>
            <span className={styles.scoreNumber}>{DORS_TESTER_CONTENT.player.score}</span>
          </div>

          <p className={styles.contextSub}>{DORS_TESTER_CONTENT.subhead}</p>
        </div>

        {/* Right: Context Switcher + Deliberate Stop */}
        <div className={styles.teaserCol}>
          <span className={styles.stepLabel}>SELECT CONTEXT LENS</span>
          <div className={styles.ctxButtons}>
            {DORS_TESTER_CONTENT.contexts.map((ctx) => {
              const isSelected = ctx.id === activeContext.id;
              return (
                <button
                  key={ctx.id}
                  type="button"
                  className={`${styles.ctxBtn} ${isSelected ? styles.ctxBtnActive : ""}`}
                  onClick={() => setSelectedCtx(ctx.id)}
                >
                  {ctx.label}
                </button>
              );
            })}
          </div>

          <div className={styles.insightBox}>
            <span className={styles.signalPill}>{activeContext.signal}</span>
            <p className={styles.insightText}>{activeContext.insight}</p>
          </div>

          <div className={styles.stopBlock}>
            <p className={styles.stopHeadline}>{DORS_TESTER_CONTENT.stopLine}</p>
            <Button
              variant="ghost"
              size="md"
              onClick={() => onRequestDemo?.()}
              className={styles.demoBtn}
            >
              {DORS_TESTER_CONTENT.cta} <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
