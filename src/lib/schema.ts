import { site, abs, ids, sameAsOrg } from '@/data/site';
import type { Product, QA } from '@/data/products';

/** JSON-LD builders. Every page emits one @graph; org, founder and website are always included so references resolve. */

/** Inline references: Google may not resolve @id across nodes, so name/url/logo travel with them. */
const orgRef = () => ({ '@type': 'Organization', '@id': ids.org, name: site.name, url: `${site.url}/`, logo: abs('/icon-512.png') });
const founderRef = () => ({ '@type': 'Person', '@id': ids.founder, name: site.founder.name, url: site.founder.url });

export const organization = () => ({
  '@type': 'Organization',
  '@id': ids.org,
  name: site.name,
  alternateName: ['Kunj Co', 'kunj.company'],
  url: site.url,
  description: site.description,
  slogan: site.tagline,
  logo: { '@type': 'ImageObject', '@id': `${site.url}/#logo`, url: abs('/icon-512.png'), width: 512, height: 512, caption: site.name },
  image: { '@id': `${site.url}/#logo` },
  foundingDate: site.foundingDate,
  founder: { '@id': ids.founder },
  location: {
    '@type': 'Place',
    address: { '@type': 'PostalAddress', addressLocality: site.location.locality, addressRegion: site.location.region, addressCountry: site.location.countryCode },
  },
  areaServed: 'Worldwide',
  knowsAbout: ['Privacy-first software', 'Calm technology', 'Android apps', 'Local-first software', 'Open-source software'],
  ...(site.email ? { email: site.email } : {}),
  ...(sameAsOrg.length ? { sameAs: sameAsOrg } : {}),
});

export const founder = () => ({
  '@type': 'Person',
  '@id': ids.founder,
  name: site.founder.name,
  alternateName: site.founder.alias,
  jobTitle: site.founder.role,
  url: site.founder.url,
  sameAs: site.founder.sameAs,
  worksFor: { '@id': ids.org },
  homeLocation: { '@type': 'Place', name: `${site.location.locality}, ${site.location.region}, ${site.location.country}` },
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': ids.website,
  url: `${site.url}/`,
  name: site.name,
  alternateName: ['Kunj Co', 'kunj.company'],
  description: site.description,
  inLanguage: 'en',
  publisher: orgRef(),
});

export const productId = (p: Product) => `${site.url}/products/${p.slug}/#app`;

export const app = (p: Product) => ({
  '@type': p.platforms.some((x) => /android|ios|wear/i.test(x)) ? ['SoftwareApplication', 'MobileApplication'] : 'SoftwareApplication',
  '@id': productId(p),
  name: p.name,
  description: p.answer,
  url: abs(`/products/${p.slug}/`),
  ...(p.icon ? { image: abs(p.icon) } : {}),
  applicationCategory: p.appCategory,
  operatingSystem: p.os,
  ...(p.licence ? { license: `https://opensource.org/license/${p.licence.toLowerCase()}` } : {}),
  ...(p.cost === 'Free' ? { isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } } : {}),
  ...(p.released ? { datePublished: p.released } : {}),
  dateModified: p.updated,
  featureList: p.features,
  ...(p.status === 'upcoming' ? { creativeWorkStatus: 'In development' } : {}),
  ...(p.shots.length ? { screenshot: p.shots.map((s) => abs(s.src)) } : {}),
  author: founderRef(),
  publisher: orgRef(),
  ...(p.site || p.links.length ? { sameAs: [p.site, ...p.links.map((l) => l.href)].filter((x, i, a) => x && a.indexOf(x) === i) } : {}),
});

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: abs(x.path) })),
});

export const faqPage = (items: QA[], path: string) => ({
  '@type': 'FAQPage',
  '@id': `${abs(path)}#faq`,
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

export const webPage = (o: { path: string; title: string; description: string; updated: string; type?: string; about?: string }) => ({
  '@type': o.type ?? 'WebPage',
  '@id': `${abs(o.path)}#webpage`,
  url: abs(o.path),
  name: o.title,
  description: o.description,
  inLanguage: 'en',
  dateModified: o.updated,
  isPartOf: { '@id': ids.website },
  about: { '@id': o.about ?? ids.org },
  primaryImageOfPage: { '@type': 'ImageObject', url: abs(`/og${o.path === '/' ? '/home' : o.path.replace(/\/$/, '')}.png`) },
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.answer', 'h1'] },
});

export const article = (o: { path: string; title: string; description: string; published: string; updated: string }) => ({
  '@type': 'BlogPosting',
  '@id': `${abs(o.path)}#article`,
  headline: o.title,
  description: o.description,
  image: abs(`/og${o.path.replace(/\/$/, '')}.png`),
  datePublished: o.published,
  dateModified: o.updated,
  inLanguage: 'en',
  author: founderRef(),
  publisher: orgRef(),
  mainEntityOfPage: { '@id': `${abs(o.path)}#webpage` },
});

export const itemList = (name: string, items: { name: string; path: string }[]) => ({
  '@type': 'ItemList',
  name,
  itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: abs(x.path) })),
});

export const graph = (...nodes: object[]) => {
  const all = [...nodes, organization(), founder(), website()] as { '@id'?: string }[];
  const seen = new Set<string>();
  return {
    '@context': 'https://schema.org',
    '@graph': all.filter((n) => {
      if (!n['@id']) return true;
      if (seen.has(n['@id'])) return false;
      seen.add(n['@id']);
      return true;
    }),
  };
};
