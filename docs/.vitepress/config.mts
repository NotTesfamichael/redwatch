import { defineConfig } from 'vitepress'

const repo = 'https://github.com/NotTesfamichael/redwatch'
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = host ? `https://${host}` : ''
const about = 'Redwatch keeps Docker containers on the newest version of their image, and puts the old one back when an update fails.'

export default defineConfig({
  title: 'Redwatch',
  description: about,
  lang: 'en',
  cleanUrls: true,
  appearance: 'force-dark',
  sitemap: site ? { hostname: site } : undefined,
  head: [
    ['link', { rel: 'icon', href: '/logo.svg', type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#0c0b0b' }],
    ['meta', { property: 'og:title', content: 'Redwatch' }],
    ['meta', { property: 'og:description', content: about }],
    ['meta', { property: 'og:image', content: `${site}/social.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    socialLinks: [{ icon: 'github', link: repo }],
    editLink: { pattern: `${repo}/edit/main/docs/:path`, text: 'Edit this page' },
    nav: [
      { text: 'Guide', link: '/guide/quickstart', activeMatch: '/guide/' },
      { text: 'Notifications', link: '/notifications/', activeMatch: '/notifications/' },
      { text: 'Reference', link: '/reference/options', activeMatch: '/reference/' },
      { text: 'About', link: '/about/comparison', activeMatch: '/about/' },
    ],
    sidebar: [
      { text: 'Start', items: [
        { text: 'Quickstart', link: '/guide/quickstart' },
        { text: 'How an update works', link: '/guide/updates' },
        { text: 'Move from Watchtower', link: '/guide/migrate' },
      ] },
      { text: 'Set it up', items: [
        { text: 'Choose containers', link: '/guide/containers' },
        { text: 'Schedule', link: '/guide/schedule' },
        { text: 'Private registries', link: '/guide/registries' },
        { text: 'Remote Docker over TLS', link: '/guide/remote' },
        { text: 'Hooks', link: '/guide/hooks' },
        { text: 'Secrets', link: '/guide/secrets' },
        { text: 'Troubleshooting', link: '/guide/troubleshooting' },
      ] },
      { text: 'Notifications', items: [
        { text: 'Services', link: '/notifications/' },
        { text: 'Email', link: '/notifications/email' },
        { text: 'Templates', link: '/notifications/templates' },
      ] },
      { text: 'Reference', items: [
        { text: 'Options', link: '/reference/options' },
        { text: 'Labels', link: '/reference/labels' },
        { text: 'HTTP API', link: '/reference/api' },
      ] },
      { text: 'About', items: [
        { text: 'Redwatch and Watchtower', link: '/about/comparison' },
        { text: 'Written in Blood', link: '/about/blood' },
        { text: 'Contribute', link: '/about/contribute' },
      ] },
    ],
    footer: { message: 'Apache-2.0. Not affiliated with Watchtower, Docker or Blood.' },
  },
})
