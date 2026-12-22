// @ts-check
// PROTOTYPE branch config: enough to host the landing-page prototype (bitplane-docs#8).
// The real config comes with the site skeleton (bitplane-docs#11).
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'bitplane',
  tagline: 'Infrastructure for AI agents',
  future: {v4: true},
  url: 'https://bitplane.cloud',
  baseUrl: '/',
  organizationName: 'bp-bitplane',
  projectName: 'bitplane-docs',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  i18n: {defaultLocale: 'en', locales: ['en']},
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          path: '../docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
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
        items: [{type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'}],
      },
      prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    }),
};

export default config;
