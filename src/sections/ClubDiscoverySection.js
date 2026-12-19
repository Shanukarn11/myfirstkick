import React, { useState } from "react";
import { CLUB_DISCOVERY_CONTENT } from "../data/platformData";
import { Section } from "../components/ui/Section";
import { Button } from "../components/ui/Button";
import styles from "./ClubDiscoverySection.module.css";

const AGE_FILTERS = ["ALL", "U15", "U17", "U19"];

export function ClubDiscoverySection({ onAction }) {
  const [ageFilter, setAgeFilter] = useState("ALL");
  const [shortlisted, setShortlisted] = useState(["p1"]);

  const visiblePlayers =
    ageFilter === "ALL"
      ? CLUB_DISCOVERY_CONTENT.players
      : CLUB_DISCOVERY_CONTENT.players.filter((p) => p.age === ageFilter);

  const toggleShortlist = (id) => {
    setShortlisted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <Section id="club-discovery" ariaLabel="Club Player Discovery" tone="default">
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>{CLUB_DISCOVERY_CONTENT.eyebrow}</span>
          <h2 className={styles.headline}>{CLUB_DISCOVERY_CONTENT.headline}</h2>
        </div>

        <Button variant="primary" size="md" onClick={() => onAction?.("join", "Club")}>
          {CLUB_DISCOVERY_CONTENT.cta}
        </Button>
      </div>

      {/* Discovery Workflow Bar */}
      <div className={styles.flowBar} aria-label="Club Discovery Workflow">
        {CLUB_DISCOVERY_CONTENT.flow.map((step, idx) => (
          <React.Fragment key={step}>
            <span className={styles.flowStep}>{step}</span>
            {idx < CLUB_DISCOVERY_CONTENT.flow.length - 1 && (
              <span className={styles.flowArrow} aria-hidden="true">
                →
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Club Dashboard Mockup */}
      <div className={styles.dashboard}>
        <div className={styles.toolbar}>
          <div className={styles.filterGroup} role="group" aria-label="Filter by Age Group">
            {AGE_FILTERS.map((age) => (
              <button
                key={age}
                type="button"
                className={`${styles.filterChip} ${
                  ageFilter === age ? styles.filterActive : ""
                }`}
                onClick={() => setAgeFilter(age)}
              >
                {age}
              </button>
            ))}
          </div>

          <div className={styles.shortlistCount}>
            Shortlisted: <span>{shortlisted.length}</span>
          </div>
        </div>

        <div className={styles.cardGrid}>
          {visiblePlayers.map((player) => {
            const isShortlisted = shortlisted.includes(player.id);
            return (
              <article key={player.id} className={styles.playerCard}>
                <div className={styles.cardTop}>
                  <div>
                    <h3 className={styles.pName}>{player.name}</h3>
                    <p className={styles.pMeta}>
                      {player.age} · {player.pos} · {player.region}
                    </p>
                  </div>
                  <div className={styles.dorsPill}>
                    <span>DORS</span>
                    <strong>{player.dors}</strong>
                  </div>
                </div>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={`${styles.shortlistBtn} ${
                      isShortlisted ? styles.shortlisted : ""
                    }`}
                    onClick={() => toggleShortlist(player.id)}
                  >
                    {isShortlisted ? "✓ Shortlisted" : "+ Shortlist"}
                  </button>
                  <span className={styles.watchTag}>WATCH</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
