/**
 * Single source of truth for studio-wide facts. Every page, schema node,
 * llms.txt and OG image reads from here. Change a fact once, here.
 *
 * Empty strings mean "not decided yet": components hide anything empty.
 */
export const site = {
  /** Always "Kunj Company", never "Kunj" alone. */
  name: 'Kunj Company',
  url: 'https://www.kunj.company',
  tagline: 'Products for a calmer life',
  /** The one-sentence description used everywhere (meta, schema, llms.txt, press). */
  description:
    'Kunj Company is a product studio from Kerala that makes small, calm and inexpensive apps for a calmer life: no ads, no tracking and no account needed.',
  /** What the name means. */
  meaning: 'Kunj means small: small products that make your life easier and calmer.',
  foundingYear: 2024,
  foundingDate: '2024',
  /** Shown as "from Kerala". Country code is only used in structured data. */
  location: { region: 'Kerala', countryCode: 'IN' },
  legal: 'Kunj Company is an independent product studio from Kerala.',
  /** Studio accounts. Fill in when they exist; empty ones are hidden. */
  social: {
    github: '',
    instagram: '',
    x: '',
  },
  /** Public contact email — to be decided. Empty hides it. */
  email: '',
  donate: { label: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/abhiramnj' },
  /** Newsletter form endpoint (e.g. Buttondown/ConvertKit form action). Empty shows "opening soon". */
  newsletter: { action: '', emailField: 'email' },
  /** Search console verification codes. */
  verification: { google: '', bing: '' },
  indexNowKey: '4f7c2a9e1b3d4c8e9a6f0b2d5e7c1a38',
  locale: 'en',
  ogLocale: 'en_GB',
  themeLight: '#f4f1ea',
  themeDark: '#141412',
} as const;

export const abs = (path: string) => new URL(path, site.url).href;

/** Stable JSON-LD identifiers, shared with the product subdomain sites. */
export const ids = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
} as const;

export const sameAsOrg = [site.social.github, site.social.instagram, site.social.x].filter(Boolean) as string[];
