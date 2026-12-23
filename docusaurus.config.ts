import type * as Preset from "@docusaurus/preset-classic";
import type { Config } from "@docusaurus/types";
import { themes } from "prism-react-renderer";
import { type IconName, iconHtml } from "./src/data/icons";

const PROTOCOL = "https://protocol.bitplane.cloud";
const CC = "https://cc.bitplane.cloud";
const GITHUB = "https://github.com/bp-bitplane";

const EXTERNAL =
  '<svg class="tools-menu__external" viewBox="0 0 24 24" aria-label="(opens in new tab)"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

const toolItem = (icon: IconName, title: string, description: string, external = false) =>
  iconHtml(icon) +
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
            { to: "/tools/cli", html: toolItem("terminal", "CLI", "Planes of git worktrees") },
            {
              to: "/tools/sessiond",
              html: toolItem("sessions", "sessiond", "Sessions that outlive the client"),
            },
            {
              to: "/tools/gateway",
              html: toolItem("gateway", "gateway", "One endpoint for every host"),
            },
            { href: CC, html: toolItem("dashboard", "Command Center", "Built on bitplane", true) },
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
