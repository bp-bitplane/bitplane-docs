// @ts-check

/** @param {string} tool */
function toolSidebar(tool) {
  return [
    `${tool}/index`,
    ...['concepts', 'guides', 'reference'].map((section) => ({
      type: /** @type {const} */ ('category'),
      label: section[0].toUpperCase() + section.slice(1),
      collapsed: false,
      link: {type: /** @type {const} */ ('doc'), id: `${tool}/${section}/index`},
      items: [],
    })),
  ];
}

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
export default {
  docs: [
    {
      type: 'category',
      label: 'Introduction',
      collapsed: false,
      items: ['introduction/what-is-bitplane', 'introduction/install', 'introduction/glossary'],
    },
    {
      type: 'category',
      label: 'System architecture',
      collapsed: false,
      items: [
        'architecture/overview',
        'architecture/hosts-and-planes',
        'architecture/sessions',
        'architecture/gateways-and-routing',
        {type: 'link', label: 'Protocol', href: 'https://protocol.bitplane.cloud'},
      ],
    },
  ],
  cli: toolSidebar('cli'),
  sessiond: toolSidebar('sessiond'),
  gateway: toolSidebar('gateway'),
};
