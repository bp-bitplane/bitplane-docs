// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const PROTOCOL = 'https://protocol.bitplane.cloud';
const CC = 'https://cc.bitplane.cloud';
const GITHUB = 'https://github.com/bp-bitplane';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'bitplane',
  tagline: 'Infrastructure for AI agents',
  favicon: 'img/logo.svg',
  future: {v4: true},
  url: 'https://bitplane.cloud',
  baseUrl: '/',
  organizationName: 'bp-bitplane',
  projectName: 'bitplane-docs',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },
  i18n: {defaultLocale: 'en', locales: ['en']},
  customFields: {protocolUrl: PROTOCOL, ccUrl: CC},
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: '../docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: `${GITHUB}/bitplane-docs/tree/main/website/`,
          admonitions: {
            extendDefaults: true,
            keywords: ['implemented', 'in-progress', 'not-implemented'],
          },
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {
        title: 'bitplane',
        logo: {alt: 'bitplane', src: 'img/logo.svg'},
        items: [
          {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
          {
            type: 'dropdown',
            label: 'Tools',
            position: 'left',
            items: [
              {to: '/tools/cli', label: 'cli'},
              {to: '/tools/sessiond', label: 'sessiond'},
              {to: '/tools/gateway', label: 'gateway'},
              {type: 'html', value: '<hr class="navbar-dropdown-sep"><span class="navbar-dropdown-label">Built on bitplane</span>'},
              {href: CC, label: 'Command Center'},
            ],
          },
          {href: GITHUB, label: 'GitHub', position: 'right'},
        ],
      },
      footer: {
        copyright: `© ${new Date().getFullYear()} bitplane`,
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
