import Link from "@docusaurus/Link";
import clsx from "clsx";
import type React from "react";
import styles from "./Concept.module.css";

export default function Concept({
  term,
  title,
  link,
  children,
  visual,
  flip,
}: {
  term: string;
  title: string;
  link?: { to: string; label: string };
  children: React.ReactNode;
  visual: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <section className={clsx(styles.concept, flip && styles.flip)}>
      <div className={styles.text}>
        <p className={styles.term}>{term}</p>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.body}>{children}</div>
        {link && (
          <Link className={styles.tool} to={link.to}>
            {link.label} →
          </Link>
        )}
      </div>
      <div className={styles.visual}>{visual}</div>
    </section>
  );
}
