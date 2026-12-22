import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './Concept.module.css';

export default function Concept({
  term,
  title,
  tool,
  children,
  visual,
  flip,
}: {
  term: string;
  title: string;
  tool?: {id: string; label: string};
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
        {tool && (
          <Link className={styles.tool} to={`/tools/${tool.id}`}>
            {tool.label} →
          </Link>
        )}
      </div>
      <div className={styles.visual}>{visual}</div>
    </section>
  );
}
