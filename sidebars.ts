import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Sidebar layout for the Trizlink documentation site.
 * Every entry maps to a real .md file under docs/.
 */
const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/create-account',
        'getting-started/quick-start',
        'getting-started/the-dashboard',
        'getting-started/install-trizlink',
      ],
    },
    {
      type: 'category',
      label: 'Features',
      collapsed: false,
      link: {
        type: 'generated-index',
        slug: '/features',
        title: 'Trizlink features, one page each',
        description:
          'Every part of Trizlink has its own page: short links, bio pages, QR codes, click analytics, workspaces and AI. Each one also says what that part leaves out.',
      },
      items: [
        'features/short-links',
        'features/link-in-bio',
        'features/qr-codes',
        'features/analytics',
        'features/traffic-alerts',
        'features/funnels-and-attribution',
        'features/reports',
        'features/custom-dashboards',
        'features/custom-domains',
        'features/link-organization',
        'features/tracking-and-utm',
        'features/workspaces-and-teams',
        'features/social-media',
        'features/widgets',
        'features/ai-features-byok',
        'features/ai-levels-and-voice',
        'features/api-access',
        'features/utility-tools',
        'features/browser-extension',
        'features/theme-customizer',
        'features/sharing',
        'features/referrals',
        'features/phone-app-view',
        'features/page-tours-and-walkthrough',
        'features/app-updates',
        'features/release-management',
      ],
    },
    {
      type: 'category',
      label: 'Your Account',
      collapsed: true,
      link: {
        type: 'generated-index',
        slug: '/account',
        title: 'Your Trizlink account and plan',
        description:
          'What belongs to you and not to a workspace: your settings, your plan and how to pay for it, your public profile, and how to export or delete your account.',
      },
      items: [
        'account/settings',
        'account/plans-and-payment',
        'account/public-profile-and-achievements',
      ],
    },
    {
      type: 'category',
      label: 'Developers',
      collapsed: true,
      link: { type: 'doc', id: 'developers/index' },
      items: [
        'developers/authentication',
        'developers/api',
        'developers/mcp',
        'developers/webhooks',
        'developers/calendar-feed',
        'developers/two-step-sign-in',
        'developers/changelog',
      ],
    },
    {
      type: 'category',
      label: 'Moving to Trizlink',
      collapsed: true,
      link: { type: 'doc', id: 'compare/index' },
      items: [
        { type: 'category', label: 'URL shortening', collapsed: true, items: ['compare/bitly', 'compare/rebrandly', 'compare/short-io', 'compare/tinyurl', 'compare/dub', 'compare/bl-ink', 'compare/cuttly', 'compare/t2m', 'compare/switchy', 'compare/yourls', 'compare/linkly'] },
        { type: 'category', label: 'Link in bio', collapsed: true, items: ['compare/linktree', 'compare/beacons', 'compare/taplink', 'compare/carrd', 'compare/milkshake', 'compare/campsite-bio', 'compare/lnk-bio', 'compare/bio-link', 'compare/hopp', 'compare/komi', 'compare/pillar'] },
        { type: 'category', label: 'Social media management', collapsed: true, items: ['compare/buffer', 'compare/planable', 'compare/hootsuite', 'compare/later', 'compare/sprout-social', 'compare/socialbee', 'compare/publer', 'compare/metricool', 'compare/zoho-social', 'compare/agorapulse', 'compare/sendible', 'compare/loomly', 'compare/vista-social', 'compare/pallyy', 'compare/mixpost'] },
      ],
    },
    {
      type: 'category',
      label: 'White-label and licensing',
      collapsed: true,
      link: { type: 'doc', id: 'white-label/index' },
      items: [
        'white-label/platform-groups',
        'white-label/setup',
        'white-label/updates-and-renewals',
        'white-label/verify-a-licence',
        'white-label/faq',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsed: true,
      items: ['guides/faq'],
    },
    {
      type: 'category',
      label: 'About',
      collapsed: true,
      items: [
        'about/privacy-and-data',
        'about/changelog',
        'about/about-the-author',
      ],
    },
  ],
};

export default sidebars;
