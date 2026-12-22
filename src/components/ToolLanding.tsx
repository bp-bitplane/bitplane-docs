import Link from "@docusaurus/Link";
import { TOOLS, type Tool } from "@site/src/data/tools";
import Layout from "@theme/Layout";
import clsx from "clsx";
import StatusBadge from "./StatusBadge";
import ToolIcon from "./ToolIcon";
import styles from "./ToolLanding.module.css";

const SECTIONS = [
  { id: "concepts", title: "Concepts", blurb: "The model behind the tool." },
  { id: "guides", title: "Guides", blurb: "Step by step through common tasks." },
  { id: "reference", title: "Reference", blurb: "Every command and option, with its status." },
];

export default function ToolLanding({ tool }: { tool: keyof typeof TOOLS }) {
  const t: Tool = TOOLS[tool];
  return (
    <Layout title={t.name} description={t.pitch}>
      {t.status !== "usable" && (
        <div className={clsx(styles.banner, styles[t.status])}>
          <div className="container">
            <strong>{t.status === "not-yet" ? "Not usable yet." : "Preview."}</strong>{" "}
            {t.statusNote} The docs describe current behaviour; each reference page says what works.
          </div>
        </div>
      )}
      <header className={styles.hero}>
        <div className={clsx("container", styles.heroInner)}>
          <ToolIcon name={t.icon} className={styles.backdrop} />
          <p className={styles.eyebrow}>
            <code>{t.bin}</code>
            <StatusBadge status={t.status} />
          </p>
          <h1 className={styles.title}>{t.name}</h1>
          <p className={styles.pitch}>{t.pitch}</p>
          <p className={styles.description}>{t.description}</p>
          <Link className="button button--primary button--lg" to={`/docs/${tool}`}>
            Read the {t.name} docs
          </Link>
        </div>
      </header>
      <main className="container">
        <div className={styles.sections}>
          {SECTIONS.map((s) => (
            <Link key={s.id} to={`/docs/${tool}/${s.id}`} className={styles.section}>
              <h3>{s.title}</h3>
              <p>{s.blurb}</p>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
