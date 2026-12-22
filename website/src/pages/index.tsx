// PROTOTYPE for bitplane-docs#8 "Landing pages and site structure": the landing route itself. Never merge.
// Three structurally different sites, switchable via ?variant=A|B|C, each page via ?page=.
// The real navbar is hidden here; each variant draws its own. "Structure" shows the variant's
// navbar, URL scheme and sidebars. Tool status values are placeholders: nothing is released yet.
import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import PrototypeSwitcher, {useParam} from '@site/src/components/PrototypeSwitcher';
import '@site/src/css/prototype.css';

type ToolId = 'cli' | 'gateway' | 'sessiond';
type Status = 'usable' | 'preview' | 'not-yet';

const TOOLS: Record<ToolId, {
  name: string; bin: string; pitch: string; long: string; status: Status; statusNote: string;
  concepts: string[]; guides: string[]; reference: string[];
  progress: {implemented: number; inProgress: number; notImplemented: number};
}> = {
  cli: {
    name: 'cli', bin: 'bp',
    pitch: 'Named sets of git worktrees that share one lifecycle.',
    long: 'A change rarely stops at one repository. bp turns the set of worktrees a change needs into one plane you create, inspect and tear down with one command.',
    status: 'preview', statusNote: 'Build from source; no release yet.',
    concepts: ['Plane', 'Project', 'Member', 'Script', 'Ownership boundary'],
    guides: ['Run a task across repos', 'Adopt an existing checkout', 'Per-project scripts', 'Recover a broken plane'],
    reference: ['Global flags', 'Member syntax', 'Exit codes', 'Refusals and waivers', 'Plane commands', 'Project commands'],
    progress: {implemented: 18, inProgress: 3, notImplemented: 2},
  },
  sessiond: {
    name: 'sessiond', bin: 'bitplane-sessiond',
    pitch: 'Keeps shells and agents alive across disconnects.',
    long: 'A long-lived per-host daemon that owns PTYs: multi-client attach, scrollback, and agent sessions that resume after a restart.',
    status: 'preview', statusNote: 'Ships inside the Command Center; no standalone release.',
    concepts: ['Session', 'Agent terminal', 'Scrollback', 'Settings'],
    guides: ['Run sessiond as a service', 'Configure the session environment'],
    reference: ['settings.toml', 'Service units', 'Supported targets'],
    progress: {implemented: 9, inProgress: 4, notImplemented: 3},
  },
  gateway: {
    name: 'gateway', bin: 'bpg',
    pitch: 'Reach your hosts and their sessions by host id.',
    long: 'A gateway keeps a host list, reaches each host over ssh, bootstraps bp and sessiond there, and routes clients to the right session daemon.',
    status: 'not-yet', statusNote: 'In development; not usable yet.',
    concepts: ['Host', 'Gateway', 'Local and remote gateways', 'Host list'],
    guides: ['Add a host', 'Run a remote gateway'],
    reference: ['bpg', 'bpg-server', 'Config file'],
    progress: {implemented: 2, inProgress: 5, notImplemented: 8},
  },
};
const ORDER: ToolId[] = ['cli', 'sessiond', 'gateway'];
const STACK_CONCEPTS = ['The bitplane stack', 'Host', 'Plane', 'Glossary'];
const CROSS_GUIDES = ['Reach a remote host (gateway + sessiond)', 'Work on one change across repos and hosts'];
const PROTOCOL = 'https://protocol.bitplane.cloud';
const CC = 'https://cc.bitplane.cloud';
const STATUS_LABEL: Record<Status, string> = {usable: 'Usable', preview: 'Preview', 'not-yet': 'Not usable yet'};

type Page = 'home' | 'tools' | ToolId | 'docs' | `${ToolId}-docs`;
type Nav = (p: Page) => void;

function A_({to, nav, children}: {to: Page; nav: Nav; children: React.ReactNode}) {
  return <a href="#" onClick={(e) => { e.preventDefault(); nav(to); }}>{children}</a>;
}
function Ext({href, children}: {href: string; children: React.ReactNode}) {
  return <a href={href} target="_blank" rel="noreferrer">{children} ↗</a>;
}
function Chip({s}: {s: Status}) {
  return <span className={`proto-chip proto-chip--${s}`}>{STATUS_LABEL[s]}</span>;
}

/* ───────────── Variant A: stack story (chosen) ───────────── */
// Docs sidebar holds only Introduction and System architecture; each tool's docs have their own
// sidebar, reached from the Tools menu or the tool's landing page at /tools/<tool>.
const INTRO = ['What is bitplane', 'Install', 'Glossary'];
const ARCH = ['Overview', 'Hosts and planes', 'Sessions', 'Gateways and routing'];
// How the Protocol and Command Center links are placed, via ?links=.
type LinksMode = '1' | '2' | '3' | '4';
const LINKS: Record<LinksMode, string> = {
  '1': 'Navbar, right',
  '2': 'Navbar "More" menu',
  '3': 'Footer + architecture sidebar',
  '4': 'Where they belong: cc in Tools, protocol in architecture',
};
function Footer() {
  return (
    <footer className="proto-footer">
      <div><h4>Docs</h4><div>Introduction</div><div>System architecture</div></div>
      <div><h4>Tools</h4>{ORDER.map((t) => <div key={t}>{t}</div>)}</div>
      <div><h4>Related</h4><div><Ext href={PROTOCOL}>Protocol</Ext></div><div><Ext href={CC}>Command Center</Ext></div><div><Ext href="https://github.com/bp-bitplane">GitHub</Ext></div></div>
    </footer>
  );
}

const A = {
  name: 'Stack story',
  navbar: ['bitplane (→ /)', 'Docs (→ /docs)', 'Tools ▾ (cli, sessiond, gateway → /tools/<tool>)', 'Protocol ↗', 'Command Center ↗', 'GitHub ↗'],
  urls: ['/', '/tools', '/tools/cli · /tools/sessiond · /tools/gateway   (landing pages, no sidebar)', '/docs   (Introduction)', '/docs/introduction/*', '/docs/architecture/*', '/docs/cli/{concepts,guides,reference}/*   (own sidebar)', '/docs/sessiond/…  /docs/gateway/…   (own sidebars)'],
  sidebars: {'Docs': ['▾ Introduction', '▾ System architecture'], 'cli (one per tool)': ['Overview', '▾ Concepts', '▾ Guides', '▾ Reference']},
  Nav: ({nav, links}: {nav: Nav; links: LinksMode}) => (
    <nav className="proto-nav">
      <A_ to="home" nav={nav}><b>bitplane</b></A_>
      <A_ to="docs" nav={nav}>Docs</A_>
      <span className="proto-dd">Tools ▾
        <span className="proto-dd-menu">
          {ORDER.map((t) => <A_ key={t} to={t} nav={nav}>{t}</A_>)}
          {links === '4' && <><hr className="proto-dd-sep" /><span className="proto-dd-label">Built on bitplane</span><Ext href={CC}>Command Center</Ext></>}
        </span>
      </span>
      <span className="proto-spacer" />
      {links === '1' && <><Ext href={PROTOCOL}>Protocol</Ext><Ext href={CC}>Command Center</Ext></>}
      {links === '2' && (
        <span className="proto-dd">More ▾
          <span className="proto-dd-menu proto-dd-menu--right"><Ext href={PROTOCOL}>Protocol</Ext><Ext href={CC}>Command Center</Ext></span>
        </span>
      )}
      <Ext href="https://github.com/bp-bitplane">GitHub</Ext>
    </nav>
  ),
  home: ({nav}: {nav: Nav}) => (
    <>
      <header className="proto-hero">
        <h1>Infrastructure for AI agents</h1>
        <p>Give agents a workspace that spans repos and hosts: planes of git worktrees, sessions that survive disconnects, and a gateway that reaches your machines.</p>
        <A_ to="docs" nav={nav}><span className="button button--primary button--lg">Read the docs</span></A_>
      </header>
      <section className="proto-layers">
        <div className="proto-layer proto-layer--ext">Command Center: a desktop app built on the stack <Ext href={CC}>its own site</Ext></div>
        <div className="proto-layer"><A_ to="gateway" nav={nav}>gateway</A_>: reach hosts, route by host id <Chip s="not-yet" /></div>
        <div className="proto-layer"><A_ to="sessiond" nav={nav}>sessiond</A_>: sessions that outlive the client <Chip s="preview" /></div>
        <div className="proto-layer"><A_ to="cli" nav={nav}>cli (bp)</A_>: planes of worktrees <Chip s="preview" /></div>
        <div className="proto-layer proto-layer--ext">Protocol: how clients, gateways and daemons talk <Ext href={PROTOCOL}>its own site</Ext></div>
      </section>
    </>
  ),
  tools: ({nav}: {nav: Nav}) => (
    <section className="proto-rows">
      <h1>Tools</h1>
      {ORDER.map((t) => (
        <div key={t} className="proto-row">
          <h2><A_ to={t} nav={nav}>{t}</A_> <code>{TOOLS[t].bin}</code> <Chip s={TOOLS[t].status} /></h2>
          <p>{TOOLS[t].pitch}</p>
        </div>
      ))}
      <p>Also built on the stack: <Ext href={CC}>Command Center</Ext></p>
    </section>
  ),
  tool: ({t, nav}: {t: ToolId; nav: Nav}) => {
    const tool = TOOLS[t];
    return (
      <>
        {tool.status !== 'usable' && (
          <div className={`proto-banner proto-banner--${tool.status}`}>
            <b>{STATUS_LABEL[tool.status]}.</b> {tool.statusNote} The docs describe current behaviour; each reference page says what works.
          </div>
        )}
        <header className="proto-hero proto-hero--tool">
          <h1>{tool.name} <code>{tool.bin}</code></h1>
          <p>{tool.pitch}</p>
          <p className="proto-muted">{tool.long}</p>
          <div className="proto-install" aria-disabled={tool.status === 'not-yet'}>
            {tool.status === 'not-yet' ? 'No install yet' : <code>cargo install --git … {tool.bin}</code>}
          </div>
        </header>
        <section className="proto-three">
          {(['concepts', 'guides', 'reference'] as const).map((k) => (
            <div key={k}><h3><A_ to={`${t}-docs`} nav={nav}>{k[0].toUpperCase() + k.slice(1)}</A_></h3><ul>{tool[k].slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </section>
      </>
    );
  },
  toolDocs: ({t, nav}: {t: ToolId; nav: Nav}) => {
    const tool = TOOLS[t];
    return (
      <div className="proto-docs">
        <aside className="proto-sidebar">
          <div className="proto-sb-item proto-sb-active">{tool.name} overview</div>
          <div className="proto-sb-cat">Concepts</div>{tool.concepts.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
          <div className="proto-sb-cat">Guides</div>{tool.guides.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
          <div className="proto-sb-cat">Reference</div>{tool.reference.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
        </aside>
        <article>
          <h1>{tool.name} docs</h1>
          <p>Own sidebar, only this tool. Back to <A_ to={t} nav={nav}>{tool.name}'s landing page</A_>; the rest of the stack is under <A_ to="docs" nav={nav}>Docs</A_>.</p>
        </article>
      </div>
    );
  },
  docs: ({nav, links}: {nav: Nav; links: LinksMode}) => (
    <div className="proto-docs">
      <aside className="proto-sidebar">
        <div className="proto-sb-cat">Introduction</div>
        {INTRO.map((x, i) => <div key={x} className={`proto-sb-item ${i === 0 ? 'proto-sb-active' : ''}`}>{x}</div>)}
        <div className="proto-sb-cat">System architecture</div>
        {ARCH.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
        {(links === '3' || links === '4') && <div className="proto-sb-item"><Ext href={PROTOCOL}>Protocol</Ext></div>}
      </aside>
      <article>
        <h1>What is bitplane</h1>
        <p>Infrastructure for AI agents. Start here, then read how the system fits together. Each tool's own docs are under <A_ to="tools" nav={nav}>Tools</A_>.</p>
      </article>
    </div>
  ),
};

/* ───────────── Variant B: tool catalog ───────────── */
// Each tool is a top-level navbar item with its own sidebar; the stack is one more "section".
const B = {
  name: 'Tool catalog',
  navbar: ['bitplane (→ /)', 'cli (→ /docs/cli)', 'sessiond', 'gateway', 'Stack (→ /docs/stack)', '— right —', 'Protocol ↗', 'Command Center ↗'],
  urls: ['/   (tool chooser)', '/tools   (comparison table)', '/cli · /sessiond · /gateway   (landing pages)', '/docs/cli/{concepts,guides,reference}/*   (own sidebar)', '/docs/sessiond/… /docs/gateway/…   (own sidebars)', '/docs/stack/concepts/*', '/docs/stack/guides/*   (cross-tool guides live with the stack)'],
  sidebars: {'cli': ['Overview', 'Install', '▾ Concepts', '▾ Guides', '▾ Reference'], 'sessiond': ['…same shape'], 'gateway': ['…same shape'], 'Stack': ['Overview', 'Concepts', 'Cross-tool guides', 'Glossary']},
  Nav: ({nav}: {nav: Nav}) => (
    <nav className="proto-nav">
      <A_ to="home" nav={nav}><b>bitplane</b></A_>
      {ORDER.map((t) => <A_ key={t} to={t} nav={nav}>{t}</A_>)}
      <A_ to="docs" nav={nav}>Stack</A_>
      <span className="proto-spacer" />
      <Ext href={PROTOCOL}>Protocol</Ext><Ext href={CC}>Command Center</Ext>
    </nav>
  ),
  home: ({nav}: {nav: Nav}) => (
    <>
      <header className="proto-hero proto-hero--compact">
        <h1>bitplane</h1>
        <p>Tools for working across many repositories and hosts. Pick one.</p>
      </header>
      <section className="proto-tiles">
        {ORDER.map((t) => (
          <A_ key={t} to={t} nav={nav}>
            <div className={`proto-tile proto-tile--${TOOLS[t].status}`}>
              <Chip s={TOOLS[t].status} />
              <h2>{t}</h2><code>{TOOLS[t].bin}</code>
              <p>{TOOLS[t].pitch}</p>
            </div>
          </A_>
        ))}
      </section>
      <p className="proto-center">How they fit together: <A_ to="docs" nav={nav}>the stack</A_> · <A_ to="tools" nav={nav}>compare tools</A_> · Desktop app: <Ext href={CC}>Command Center</Ext></p>
    </>
  ),
  tools: ({nav}: {nav: Nav}) => (
    <section>
      <h1>Tools</h1>
      <table className="proto-table">
        <thead><tr><th>Tool</th><th>Binary</th><th>Runs on</th><th>Status</th><th>Reference coverage</th></tr></thead>
        <tbody>
          {ORDER.map((t) => {
            const p = TOOLS[t].progress;
            return (
              <tr key={t}>
                <td><A_ to={t} nav={nav}>{t}</A_></td><td><code>{TOOLS[t].bin}</code></td>
                <td>{t === 'gateway' ? 'your machine or a server' : 'every host'}</td>
                <td><Chip s={TOOLS[t].status} /></td>
                <td>{p.implemented} implemented · {p.inProgress} in progress · {p.notImplemented} planned</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  ),
  tool: ({t}: {t: ToolId; nav: Nav}) => {
    const tool = TOOLS[t];
    const p = tool.progress, total = p.implemented + p.inProgress + p.notImplemented;
    return (
      <div className="proto-split">
        <div>
          <Chip s={tool.status} />
          <h1>{tool.name}</h1>
          <p className="proto-lead">{tool.pitch}</p>
          <p>{tool.long}</p>
          <h3>Status</h3>
          <div className="proto-bar">
            <span style={{flex: p.implemented}} className="proto-bar-impl" />
            <span style={{flex: p.inProgress}} className="proto-bar-prog" />
            <span style={{flex: p.notImplemented}} className="proto-bar-not" />
          </div>
          <p className="proto-muted">{p.implemented}/{total} reference pages implemented. {tool.statusNote}</p>
        </div>
        <div className="proto-card">
          <h3>Start here</h3>
          <ol>{tool.guides.slice(0, 2).map((g) => <li key={g}>{g}</li>)}</ol>
          <h3>Concepts</h3><p>{tool.concepts.join(' · ')}</p>
          <h3>Reference</h3><p>{tool.reference.join(' · ')}</p>
        </div>
      </div>
    );
  },
  docs: () => (
    <div className="proto-docs">
      <aside className="proto-sidebar">
        <div className="proto-sb-item proto-sb-active">Overview</div>
        <div className="proto-sb-cat">Concepts</div>{STACK_CONCEPTS.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
        <div className="proto-sb-cat">Cross-tool guides</div>{CROSS_GUIDES.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
      </aside>
      <article><h1>The stack</h1><p>Its own section, like a fourth tool: how cli, sessiond and gateway fit together, the shared vocabulary, and guides that need more than one tool. Each tool's own docs only cover that tool.</p></article>
    </div>
  ),
};

/* ───────────── Variant C: jobs first ───────────── */
// Home is a list of jobs; tool landings are the index page of each tool's docs (inside the sidebar).
const C = {
  name: 'Jobs first',
  navbar: ['bitplane (→ /)', 'Get started (→ /docs)', 'Guides (→ /docs/guides)', 'Tools ▾ (→ /docs/<tool>)', '— right —', 'Protocol ↗', 'Command Center ↗'],
  urls: ['/   (jobs)', '/tools   (short list)', '/docs   (get started: what the stack is, install what is usable)', '/docs/guides/*   (all cross-tool guides, tagged with the tools they use)', '/docs/cli   (= cli landing page, inside its sidebar)', '/docs/cli/{concepts,guides,reference}/*', '/docs/sessiond… /docs/gateway…'],
  sidebars: {'cli (landing is the first item)': ['cli', '▾ Concepts', '▾ Guides', '▾ Reference'], 'Guides': ['Reach a remote host', 'Work on one change across repos and hosts', '…'], 'Get started': ['What is bitplane', 'Stack concepts', 'Glossary']},
  Nav: ({nav}: {nav: Nav}) => (
    <nav className="proto-nav">
      <A_ to="home" nav={nav}><b>bitplane</b></A_>
      <A_ to="docs" nav={nav}>Get started</A_>
      <A_ to="docs" nav={nav}>Guides</A_>
      <span className="proto-dd">Tools ▾
        <span className="proto-dd-menu">{ORDER.map((t) => <A_ key={t} to={t} nav={nav}>{t}</A_>)}<A_ to="tools" nav={nav}>All tools</A_></span>
      </span>
      <span className="proto-spacer" />
      <Ext href={PROTOCOL}>Protocol</Ext><Ext href={CC}>Command Center</Ext>
    </nav>
  ),
  home: ({nav}: {nav: Nav}) => {
    const jobs: {job: string; tools: ToolId[]; to: Page}[] = [
      {job: 'Make one change across several repos', tools: ['cli'], to: 'cli'},
      {job: 'Keep shells and agents running when you disconnect', tools: ['sessiond'], to: 'sessiond'},
      {job: 'Work on a remote host as if it were local', tools: ['gateway', 'sessiond'], to: 'gateway'},
      {job: 'Do all of it from a desktop app', tools: [], to: 'home'},
    ];
    return (
      <section className="proto-jobs">
        <h1>What are you trying to do?</h1>
        {jobs.map((j) => {
          const worst: Status = j.tools.some((t) => TOOLS[t].status === 'not-yet') ? 'not-yet' : j.tools.length ? 'preview' : 'usable';
          return (
            <div key={j.job} className={`proto-job proto-job--${worst}`}>
              <span className="proto-job-title">{j.tools.length ? <A_ to={j.to} nav={nav}>{j.job} →</A_> : <Ext href={CC}>{j.job}</Ext>}</span>
              <span className="proto-job-tools">{j.tools.length ? j.tools.map((t) => <code key={t}>{t}</code>) : <span>Command Center</span>}</span>
              {j.tools.length > 0 && <Chip s={worst} />}
            </div>
          );
        })}
        <p className="proto-muted">Each job opens the tool's docs, or a cross-tool guide when it needs several. Jobs whose tools aren't usable yet are dimmed.</p>
      </section>
    );
  },
  tools: ({nav}: {nav: Nav}) => (
    <section><h1>Tools</h1><ul>{ORDER.map((t) => <li key={t}><A_ to={t} nav={nav}>{t}</A_>: {TOOLS[t].pitch} <Chip s={TOOLS[t].status} /></li>)}</ul></section>
  ),
  tool: ({t}: {t: ToolId; nav: Nav}) => {
    const tool = TOOLS[t];
    return (
      <div className="proto-docs">
        <aside className="proto-sidebar">
          <div className="proto-sb-item proto-sb-active">{tool.name}</div>
          <div className="proto-sb-cat">Concepts</div>{tool.concepts.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
          <div className="proto-sb-cat">Guides</div>{tool.guides.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
          <div className="proto-sb-cat">Reference</div>{tool.reference.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
        </aside>
        <article>
          <h1>{tool.name} <code>{tool.bin}</code></h1>
          <div className={`alert ${tool.status === 'not-yet' ? 'alert--danger' : 'alert--warning'}`}>
            <b>{STATUS_LABEL[tool.status]}:</b> {tool.statusNote}
          </div>
          <p className="proto-lead">{tool.pitch}</p>
          <p>{tool.long}</p>
          <h2>Used in</h2>
          <ul>{CROSS_GUIDES.filter((g) => g.includes(t) || t === 'cli').map((g) => <li key={g}>{g}</li>)}</ul>
        </article>
      </div>
    );
  },
  docs: () => (
    <div className="proto-docs">
      <aside className="proto-sidebar">
        <div className="proto-sb-item proto-sb-active">What is bitplane</div>
        <div className="proto-sb-item">Stack concepts</div><div className="proto-sb-item">Glossary</div>
        <div className="proto-sb-cat">Guides</div>{CROSS_GUIDES.map((x) => <div key={x} className="proto-sb-item">{x}</div>)}
      </aside>
      <article><h1>Get started</h1><p>What the stack is, what you can install today, and the guides that span tools. Tool docs live under Tools.</p></article>
    </div>
  ),
};

const VARIANTS = {A, B, C} as const;
type VKey = keyof typeof VARIANTS;
const PAGES: Page[] = ['home', 'tools', 'cli', 'sessiond', 'gateway', 'docs', 'cli-docs', 'sessiond-docs', 'gateway-docs'];

function Structure({v}: {v: (typeof VARIANTS)[VKey]}) {
  return (
    <div className="proto-structure">
      <div><h4>Navbar</h4><ul>{v.navbar.map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div><h4>URLs</h4><ul>{v.urls.map((x) => <li key={x}><code>{x}</code></li>)}</ul></div>
      <div><h4>Sidebars</h4>{Object.entries(v.sidebars).map(([k, items]) => <div key={k}><b>{k}</b><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    </div>
  );
}

export default function PrototypeLanding() {
  const [variant] = useParam('variant', 'A');
  const [linksParam] = useParam('links', '1');
  const links = (linksParam in LINKS ? linksParam : '1') as LinksMode;
  const [page, setPage] = useParam('page', 'home');
  const [showStructure, setShowStructure] = useParam('structure', '0');
  const key = (variant in VARIANTS ? variant : 'A') as VKey;
  const v = VARIANTS[key];
  const p = (PAGES.includes(page as Page) ? page : 'home') as Page;
  const nav: Nav = (to) => setPage(to);

  let body: React.ReactNode;
  if (p === 'home') body = <v.home nav={nav} />;
  else if (p === 'tools') body = <v.tools nav={nav} />;
  else if (p === 'docs') body = <v.docs nav={nav} links={links} />;
  else if (p.endsWith('-docs')) {
    const t = p.replace('-docs', '') as ToolId;
    body = 'toolDocs' in v ? <v.toolDocs t={t} nav={nav} /> : <v.tool t={t} nav={nav} />;
  }
  else body = <v.tool t={p as ToolId} nav={nav} />;

  return (
    <Layout title={`Prototype ${key}`} noFooter>
      <Head><html className="proto-page" /></Head>
      <v.Nav nav={nav} links={links} />
      <div className="proto-pagebar">
        Page: {PAGES.map((x) => <button key={x} className={x === p ? 'proto-on' : ''} onClick={() => setPage(x)}>{x}</button>)}
      </div>
      {showStructure === '1' && <Structure v={v} />}
      <main className="proto-main">{body}</main>
      {key === 'A' && links === '3' && <Footer />}
      {key === 'A' ? (
        <PrototypeSwitcher
          param="links"
          variants={Object.keys(LINKS)}
          names={LINKS}
          extra={<button onClick={() => setShowStructure(showStructure === '1' ? '0' : '1')}>{showStructure === '1' ? 'Hide' : 'Show'} structure</button>}
        />
      ) : (
        <PrototypeSwitcher
          variants={Object.keys(VARIANTS)}
          names={Object.fromEntries(Object.entries(VARIANTS).map(([k, x]) => [k, x.name]))}
        />
      )}
    </Layout>
  );
}
