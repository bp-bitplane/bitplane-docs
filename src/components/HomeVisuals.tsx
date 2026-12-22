import clsx from "clsx";
import type React from "react";
import styles from "./HomeVisuals.module.css";

export function PlaneWindow() {
  const members = ["acme/api", "acme/web", "acme/docs"];
  return (
    <Window title="~/planes/auth-work">
      {members.map((m) => (
        <Row
          key={m}
          lead={<span className={styles.folder}>▸</span>}
          name={m}
          meta={<span className={styles.branch}>feat-login</span>}
        />
      ))}
    </Window>
  );
}

const CLIENTS = [
  { name: "Command Center", note: "desktop app", y: 7.5 },
  { name: "n8n", note: "workflow", y: 22.5 },
  { name: "CI job", note: "pipeline", y: 37.5 },
  { name: "your tool", note: "anything", y: 52.5, yours: true },
];

const HARNESSES = ["Claude Code", "Codex", "Gemini CLI", "opencode"];

export function ClientsDiagram() {
  return (
    <figure className={styles.figure}>
      <div className={styles.roles}>
        <svg className={styles.wires} viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden>
          {CLIENTS.map((c) => {
            const end = 30 + (c.y - 30) * 0.4;
            return <path key={c.name} d={`M34 ${c.y} C 45 ${c.y}, 45 ${end}, 56 ${end}`} />;
          })}
        </svg>
        {CLIENTS.map((c) => (
          <Node
            key={c.name}
            className={clsx(styles.app, c.yours && styles.yours)}
            name={c.name}
            note={c.note}
            style={{ top: `${(c.y / 60) * 100}%` }}
          />
        ))}
        <div className={styles.hub}>
          <span className={styles.nodeName}>bitplane</span>
          <span className={styles.hubNote}>one protocol, already running</span>
          <span className={styles.provided}>
            {HARNESSES.map((h) => (
              <span key={h} className={styles.tag}>
                {h}
              </span>
            ))}
            <span className={clsx(styles.tag, styles.more)}>many more</span>
          </span>
        </div>
      </div>
      <figcaption className={styles.caption}>
        Today only Claude Code is supported; more harnesses are planned via TanStack AI.
      </figcaption>
    </figure>
  );
}

// Box positions and connector endpoints share one 100×60 coordinate space, so lines meet boxes exactly.
const DAEMONS = [
  { host: "local", via: "stdio", y: 10 },
  { host: "devbox", via: "ssh", y: 30 },
  { host: "ci", via: "ssh", y: 50 },
];

export function RolesDiagram() {
  return (
    <div className={styles.roles}>
      <svg className={styles.wires} viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden>
        <line x1="24" y1="30" x2="38" y2="30" />
        {DAEMONS.map((d) => (
          <path key={d.host} d={`M62 30 C 69 30, 69 ${d.y}, 76 ${d.y}`} />
        ))}
      </svg>
      <Node className={styles.client} name="client" note="Command Center" style={{ top: "50%" }} />
      <span className={styles.wireLabel} style={{ left: "31%", top: "50%" }}>
        WebSocket
      </span>
      <Node
        className={styles.gateway}
        name="gateway"
        note="one endpoint"
        style={{ top: "50%" }}
        accent
      />
      {DAEMONS.map((d) => (
        <Node
          key={d.host}
          className={styles.daemon}
          name="daemon"
          note={d.host}
          tag={d.via}
          style={{ top: `${(d.y / 60) * 100}%` }}
        />
      ))}
    </div>
  );
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={styles.window}>
      <div className={styles.titlebar}>
        <span className={styles.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.windowTitle}>{title}</span>
      </div>
      <div className={styles.rows}>{children}</div>
    </div>
  );
}

function Row({ lead, name, meta }: { lead: React.ReactNode; name: string; meta: React.ReactNode }) {
  return (
    <div className={styles.row}>
      <span className={styles.lead}>{lead}</span>
      <span className={styles.name}>{name}</span>
      <span>{meta}</span>
    </div>
  );
}

function Node({
  name,
  note,
  tag,
  className,
  style,
  accent,
}: {
  name: string;
  note: string;
  tag?: string;
  className: string;
  style: React.CSSProperties;
  accent?: boolean;
}) {
  return (
    <div className={clsx(styles.node, accent && styles.accent, className)} style={style}>
      <span className={styles.nodeName}>{name}</span>
      <span className={styles.nodeNote}>
        {note}
        {tag && <span className={styles.tag}>{tag}</span>}
      </span>
    </div>
  );
}
