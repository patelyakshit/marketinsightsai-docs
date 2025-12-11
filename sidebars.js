// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'guides/quick-start',
        'guides/chat-interface',
        'guides/tapestry-reports',
        'guides/marketing-studio',
      ],
    },
    {
      type: 'category',
      label: 'Concepts',
      collapsed: false,
      items: [
        'concepts/architecture',
        'concepts/agent-system',
        'concepts/tapestry-segmentation',
        'concepts/tool-registry',
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      collapsed: true,
      items: [
        'api/overview',
        'api/authentication',
        {
          type: 'category',
          label: 'Endpoints',
          items: [
            'api/endpoints/chat',
            'api/endpoints/agent-v2',
            'api/endpoints/reports',
            'api/endpoints/knowledge-base',
            'api/endpoints/sessions',
          ],
        },
        'api/tools',
        'api/webhooks',
        'api/errors',
      ],
    },
    {
      type: 'category',
      label: 'Development',
      collapsed: true,
      items: [
        'development/setup',
        'development/architecture',
        'development/contributing',
        'development/deployment',
        'development/testing',
      ],
    },
    {
      type: 'category',
      label: 'Resources',
      collapsed: true,
      items: [
        'changelog',
        'roadmap',
        'faq',
      ],
    },
  ],
};

export default sidebars;
