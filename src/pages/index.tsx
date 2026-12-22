import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Concept from "@site/src/components/Concept";
import { ClientsDiagram, PlaneWindow, RolesDiagram } from "@site/src/components/HomeVisuals";
import Layout from "@theme/Layout";
import styles from "./index.module.css";

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const protocolUrl = siteConfig.customFields?.protocolUrl as string;
  return (
    <Layout description={siteConfig.tagline}>
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>{siteConfig.tagline}</h1>
          <p className={styles.subtitle}>
            Give agents a workspace that spans repositories and hosts: planes of git worktrees,
            sessions that survive disconnects, and a gateway that reaches your machines.
          </p>
          <Link className="button button--primary button--lg" to="/docs">
            Read the docs
          </Link>
        </div>
      </header>
      <main className="container">
        <Concept
          term="Your client"
          title="Build your own client"
          link={{ to: protocolUrl, label: "Read the protocol" }}
          visual={<ClientsDiagram />}
        >
          <p>
            The Command Center is one client built on bitplane. Yours can be anything that opens a
            WebSocket: an n8n workflow that spins up a plane and starts an agent when an issue is
            labelled, a CI job, a chat bot, or an editor extension.
          </p>
          <p>
            The infrastructure is already there: planes on every host, sessions that outlive the
            connection, and a gateway that reaches each machine over ssh. A client speaks one
            protocol, JSON-RPC, and gets all of it without building any of it.
          </p>
        </Concept>

        <Concept
          term="Plane"
          title="One change, every repo it touches"
          flip
          link={{ to: "/tools/cli", label: "Managed by bp" }}
          visual={<PlaneWindow />}
        >
          <p>
            A plane is a named set of git worktrees, one per project, created together and torn down
            together, living in one directory you can <code>cd</code> into.
          </p>
          <p>
            Give an agent a plane and it has everything the change needs, isolated from every other
            piece of work on the same repos.
          </p>
        </Concept>

        <Concept
          term="The three roles"
          title="Daemon, gateway, client"
          link={{ to: "/tools/gateway", label: "The gateway" }}
          visual={<RolesDiagram />}
        >
          <p>
            A <strong>daemon</strong> runs on a host (one OS account on a machine, VM or container)
            and owns that host's planes, sessions and agents. Every host has exactly one.
          </p>
          <p>
            A <strong>gateway</strong> gives clients one endpoint for many hosts: it reaches each
            over ssh and relays the connection to that host's daemon without reading it.
          </p>
          <p>
            A <strong>client</strong>, such as the Command Center, talks to daemons through the
            gateway. The messages are the same on every hop, so a remote host works like a local
            one.
          </p>
        </Concept>

        <section className={styles.next}>
          <h2>How it fits together</h2>
          <p>The system architecture walks through hosts, sessions and gateways in depth.</p>
          <Link className="button button--secondary button--lg" to="/docs/architecture/overview">
            System architecture
          </Link>
        </section>
      </main>
    </Layout>
  );
}
