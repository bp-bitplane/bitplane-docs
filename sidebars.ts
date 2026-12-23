import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const toolSidebar = (tool: string): SidebarsConfig[string] => [
  `${tool}/index`,
  ...["concepts", "guides", "reference"].map((section) => ({
    type: "category" as const,
    label: section[0].toUpperCase() + section.slice(1),
    collapsed: false,
    link: { type: "doc" as const, id: `${tool}/${section}/index` },
    items: [],
  })),
  `${tool}/glossary`,
];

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
  cli: toolSidebar("cli"),
  sessiond: toolSidebar("sessiond"),
  gateway: toolSidebar("gateway"),
} satisfies SidebarsConfig;
