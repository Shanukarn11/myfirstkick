import React from "react";
import { useInView } from "../../hooks/useInView";
import styles from "./Section.module.css";

/**
 * Consistent full-bleed section wrapper with container alignment
 * and optional scroll-triggered reveal.
 */
export function Section({
  id,
  ariaLabel,
  children,
  className = "",
  containerClassName = "",
  tone = "default",
  reveal = true,
}) {
  const [ref, isInView] = useInView();

  const sectionClasses = [styles.section, styles[tone], className]
    .filter(Boolean)
    .join(" ");

  const innerClasses = [
    styles.container,
    reveal ? "reveal" : "",
    reveal && isInView ? "is-visible" : "",
    containerClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} aria-label={ariaLabel} className={sectionClasses}>
      <div ref={reveal ? ref : undefined} className={innerClasses}>
        {children}
      </div>
    </section>
  );
}
