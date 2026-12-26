import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

type Items = Extract<SidebarsConfig[string], unknown[]>;
type Sections = Partial<Record<"concepts" | "guides" | "reference", Items>>;

const toolSidebar = (tool: string, sections: Sections = {}, intro: Items = []): Items => [
  `${tool}/index`,
  ...intro,
  ...(["concepts", "guides", "reference"] as const).map((section) => ({
    type: "category" as const,
    label: section[0].toUpperCase() + section.slice(1),
    collapsed: false,
    link: { type: "doc" as const, id: `${tool}/${section}/index` },
    items: sections[section] ?? [],
  })),
  `${tool}/glossary`,
];

const pages = (dir: string, names: string[]) => names.map((name) => `${dir}/${name}`);

const cliSections: Sections = {
  concepts: pages("cli/concepts", ["plane", "project", "member", "script", "ownership-boundary"]),
  guides: pages("cli/guides", [
    "run-a-task-across-repos",
    "use-an-existing-checkout",
    "per-project-scripts",
    "recover-a-broken-plane",
  ]),
  reference: [
    ...pages("cli/reference", [
      "global-flags",
      "member-syntax",
      "exit-codes",
      "refusals-and-waivers",
      "requests-on-stdin",
      "progress-fd",
    ]),
    {
      type: "category",
      label: "Plane commands",
      items: pages("cli/reference/plane", [
        "create",
        "add",
        "rm",
        "destroy",
        "list",
        "show",
        "status",
        "run",
      ]),
    },
    {
      type: "category",
      label: "Project commands",
      items: pages("cli/reference/project", ["add", "list", "fetch"]),
    },
    {
      type: "category",
      label: "Not built yet",
      items: [
        ...pages("cli/reference/plane", ["rename", "repair", "doctor"]),
        ...pages("cli/reference/project", ["adopt", "show", "rename", "rm"]),
      ],
    },
  ],
};

const sessiondSections: Sections = {
  concepts: pages("sessiond/concepts", [
    "sessions",
    "agents",
    "adjutant",
    "environment",
    "instances",
    "planes-and-jobs",
    "files-and-git",
  ]),
  guides: pages("sessiond/guides", [
    "set-the-environment",
    "run-as-a-service",
    "restart-and-update",
    "second-instance",
  ]),
  reference: pages("sessiond/reference", [
    "commands",
    "settings",
    "environment-variables",
    "files",
    "adjutant",
  ]),
};

const gatewaySections: Sections = {
  concepts: pages("gateway/concepts", ["hosts", "what-keeps-running", "connections"]),
  guides: pages("gateway/guides", [
    "add-a-user-run-host",
    "run-the-gateway-yourself",
    "add-a-gateway-run-host",
    "restart-and-update",
    "fix-a-host-error",
  ]),
  reference: pages("gateway/reference", ["bpg-server", "config", "files"]),
};

export default {
  docs: [
    {
      type: "category",
      label: "Introduction",
      collapsed: false,
      items: ["introduction/what-is-bitplane", "introduction/install", "introduction/glossary"],
    },
    {
      type: "category",
      label: "System architecture",
      collapsed: false,
      items: [
        "architecture/overview",
        "architecture/hosts-and-planes",
        "architecture/sessions",
        "architecture/gateways-and-routing",
        "architecture/authentication",
        { type: "link", label: "Protocol", href: "https://protocol.bitplane.cloud" },
      ],
    },
  ],
  cli: toolSidebar("cli", cliSections, ["cli/install"]),
  sessiond: toolSidebar("sessiond", sessiondSections),
  gateway: toolSidebar("gateway", gatewaySections),
} satisfies SidebarsConfig;
