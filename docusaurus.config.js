// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'MarketInsightsAI',
  tagline: 'Autonomous AI Agent Platform for Location Intelligence',
  favicon: 'img/favicon.ico',

  // Production URL
  url: 'https://docs.marketinsightsai.com',
  baseUrl: '/',

  // GitHub pages deployment config (if using GitHub Pages)
  organizationName: 'patelyakshit',
  projectName: 'marketinsightsai-docs',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/patelyakshit/marketinsightsai-docs/tree/main/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/patelyakshit/marketinsightsai-docs/tree/main/',
          blogTitle: 'MarketInsightsAI Blog',
          blogDescription: 'Updates, tutorials, and insights from MarketInsightsAI',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Social card image
      image: 'img/social-card.png',

      // Announcement bar (optional)
      announcementBar: {
        id: 'beta_notice',
        content: 'MarketInsightsAI is currently in beta. <a href="/docs/changelog">See what\'s new</a>',
        backgroundColor: '#3b82f6',
        textColor: '#ffffff',
        isCloseable: true,
      },

      navbar: {
        title: 'MarketInsightsAI',
        logo: {
          alt: 'MarketInsightsAI Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: 'Documentation',
          },
          {
            to: '/docs/api/overview',
            label: 'API Reference',
            position: 'left',
          },
          {
            to: '/blog',
            label: 'Blog',
            position: 'left',
          },
          {
            to: '/docs/changelog',
            label: 'Changelog',
            position: 'left',
          },
          {
            href: 'https://marketinsightsai.vercel.app',
            label: 'Launch App',
            position: 'right',
            className: 'navbar-launch-button',
          },
          {
            href: 'https://github.com/patelyakshit/marketinsightsai-backend',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              {
                label: 'Getting Started',
                to: '/docs/intro',
              },
              {
                label: 'Concepts',
                to: '/docs/concepts/architecture',
              },
              {
                label: 'API Reference',
                to: '/docs/api/overview',
              },
            ],
          },
          {
            title: 'Guides',
            items: [
              {
                label: 'Quick Start',
                to: '/docs/guides/quick-start',
              },
              {
                label: 'Tapestry Reports',
                to: '/docs/guides/tapestry-reports',
              },
              {
                label: 'Marketing Studio',
                to: '/docs/guides/marketing-studio',
              },
            ],
          },
          {
            title: 'Development',
            items: [
              {
                label: 'Local Setup',
                to: '/docs/development/setup',
              },
              {
                label: 'Contributing',
                to: '/docs/development/contributing',
              },
              {
                label: 'Deployment',
                to: '/docs/development/deployment',
              },
            ],
          },
          {
            title: 'Links',
            items: [
              {
                label: 'Launch App',
                href: 'https://marketinsightsai.vercel.app',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/patelyakshit/marketinsightsai-backend',
              },
              {
                label: 'Blog',
                to: '/blog',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} MarketInsightsAI. Built with Docusaurus.`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'python', 'typescript', 'json'],
      },

      // Algolia search (configure after deployment)
      // algolia: {
      //   appId: 'YOUR_APP_ID',
      //   apiKey: 'YOUR_SEARCH_API_KEY',
      //   indexName: 'marketinsightsai',
      //   contextualSearch: true,
      // },

      // Color mode
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),
};

export default config;
