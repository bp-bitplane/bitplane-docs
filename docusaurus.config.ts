import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { ExternalLink, Network, Server, SquareTerminal } from "lucide-static";
import { themes } from "prism-react-renderer";

const PROTOCOL = "https://protocol.bitplane.cloud";
const CC = "https://cc.bitplane.cloud";
const GITHUB = "https://github.com/bp-bitplane";

// Navbar items take HTML strings, hence lucide-static. Keep the icons in step with src/data/icons.ts.
const EXTERNAL = `<span class="tools-menu__external" role="img" aria-label="(opens in new tab)">${ExternalLink}</span>`;

const CC_ICON = '<span class="app-icon"></span>';

const toolItem = (icon: string, title: string, description: string, external = false) =>
  `<span class="tool-icon" aria-hidden="true">${icon}</span>` +
  `<span class="tools-menu__text"><span class="tools-menu__title">${title}${external ? EXTERNAL : ""}</span>` +
  `<span class="tools-menu__description">${description}</span></span>`;

const config: Config = {
  title: "bitplane",
  tagline: "Infrastructure for AI agents",
  favicon: "img/logo.svg",
  future: { v4: true },
  url: "https://bitplane.cloud",
  baseUrl: "/",
  organizationName: "bp-bitplane",
  projectName: "bitplane-docs",
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  markdown: {
    format: "detect",
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: "throw", onBrokenMarkdownImages: "throw" },
  },
  customFields: { protocolUrl: PROTOCOL, ccUrl: CC },
  themes: [
    "@docusaurus/theme-mermaid",
    [
      "@easyops-cn/docusaurus-search-local",
      { hashed: true, indexBlog: false, docsRouteBasePath: "/docs" },
    ],
  ],
  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "docs",
          sidebarPath: "./sidebars.ts",
          numberPrefixParser: false,
          editUrl: ({ docPath }) => `${GITHUB}/bitplane-docs/edit/main/docs/${docPath}`,
          admonitions: {
            keywords: ["implemented", "in-progress", "not-implemented", "protocol"],
            extendDefaults: true,
          },
        },
        blog: false,
        theme: { customCss: "./src/css/custom.css" },
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: "bitplane",
      logo: { alt: "bitplane", src: "img/logo.svg" },
      items: [
        { type: "docSidebar", sidebarId: "docs", position: "left", label: "Docs" },
        {
          type: "dropdown",
          label: "Tools",
          position: "left",
          className: "tools-menu",
          items: [
            { to: "/tools/cli", html: toolItem(SquareTerminal, "CLI", "Planes of git worktrees") },
            {
              to: "/tools/sessiond",
              html: toolItem(Server, "sessiond", "Sessions that outlive the client"),
            },
            {
              to: "/tools/gateway",
              html: toolItem(Network, "gateway", "One endpoint for every host"),
            },
            {
              href: CC,
              html: toolItem(CC_ICON, "Command Center", "Built on bitplane", true),
            },
          ],
        },
        { href: GITHUB, label: "GitHub", position: "right" },
      ],
    },
    footer: { copyright: `© ${new Date().getFullYear()} bitplane` },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula,
      additionalLanguages: ["rust", "toml"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
