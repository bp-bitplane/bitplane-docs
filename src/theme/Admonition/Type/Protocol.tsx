import type { Props } from "@theme/Admonition";
import type { ReactNode } from "react";
import styles from "./Protocol.module.css";

export default function AdmonitionTypeProtocol({ children }: Props): ReactNode {
  return (
    <aside className={styles.protocol} aria-label="Protocol">
      <p className={styles.title}>Writing a client?</p>
      <p className={styles.note}>The protocol has the exact rules:</p>
      <div className={styles.links}>{children}</div>
    </aside>
  );
}
