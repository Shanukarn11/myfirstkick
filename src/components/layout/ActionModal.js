import React, { useState } from "react";
import { Button } from "../ui/Button";
import styles from "./ActionModal.module.css";

export function ActionModal({ modalState, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  if (!modalState) return null;

  const { mode, role } = modalState;
  const isDemo = mode === "demo";
  const isLogin = mode === "login";

  const title = isDemo
    ? "REQUEST PRIVATE DORS DEMONSTRATION"
    : isLogin
    ? "LOGIN TO MYFIRSTKICK"
    : `JOIN MYFIRSTKICK${role ? ` · ${role.toUpperCase()}` : ""}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div className={styles.top}>
          <h2 className={styles.title}>{title}</h2>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Close dialog"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {submitted ? (
          <div className={styles.successBox}>
            <p className={styles.successTitle}>Request Received</p>
            <p className={styles.successText}>
              Thank you. Our team will reach out shortly with next steps.
            </p>
            <Button variant="primary" size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <label className={styles.field}>
              <span>{isLogin ? "Email or MFK ID" : "Full Name / Organization"}</span>
              <input
                type="text"
                required
                placeholder={isLogin ? "you@example.com" : "Enter name or club"}
              />
            </label>

            {!isLogin && (
              <label className={styles.field}>
                <span>Work / Contact Email</span>
                <input type="email" required placeholder="you@example.com" />
              </label>
            )}

            {isLogin && (
              <label className={styles.field}>
                <span>Password</span>
                <input type="password" required placeholder="••••••••" />
              </label>
            )}

            <div className={styles.actions}>
              <Button variant="secondary" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                {isDemo ? "Request Demo" : isLogin ? "Sign In" : "Continue"}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
