/**
 * SEO metadata for every static page. Pages read their title/description from here,
 * and the sitemap, llms.txt, urls.txt and OG images are generated from this list
 * (plus products and journal posts). Keep titles 30–60 chars, descriptions 120–160.
 */
export interface PageMeta {
  path: string;
  /** <title> (the layout appends " | Kunj Company" except on the home page). */
  title: string;
  description: string;
  /** Short label for nav/breadcrumbs and OG kicker. */
  label: string;
  updated: string;
  priority: number;
  /** Include in llms.txt "Start here". */
  primary?: boolean;
}

export const pages: PageMeta[] = [
  { path: '/', label: 'Home', title: 'Kunj Company: small, private apps for a calmer life', description: 'Kunj Company is a one-person indie studio in Kochi, India, making calm, privacy-first apps: Cycler, LMusic and Yuyu. No ads, no accounts, mostly open source.', updated: '2026-12-04', priority: 1.0, primary: true },
  { path: '/products/', label: 'Products', title: 'Apps by Kunj Company: Cycler, LMusic, Yuyu and more', description: 'Every app made by Kunj Company: Cycler, LMusic and Yuyu today, with Dotweek, finCrow and Quizzed coming. Calm, privacy-first and inexpensive by design.', updated: '2026-12-04', priority: 0.9, primary: true },
  { path: '/manifesto/', label: 'Manifesto', title: 'Manifesto: why Kunj Company makes calm software', description: 'The rules behind every Kunj Company app: no ads, no accounts, no data sales, local-first by default, open source where possible, fair prices and a plain voice.', updated: '2026-12-04', priority: 0.8, primary: true },
  { path: '/about/', label: 'About', title: 'About Kunj Company and its founder, Abhiram N J', description: 'Kunj Company is the one-person studio of Abhiram N J, a designer and developer in Kochi, Kerala. Founded in 2024, it makes small, privacy-first apps.', updated: '2026-12-04', priority: 0.8, primary: true },
  { path: '/faq/', label: 'FAQ', title: 'Kunj Company FAQ: the apps, privacy and the studio', description: 'Answers about Kunj Company: who makes the apps, what data they collect, which platforms they run on, how the studio is funded and how to get in touch.', updated: '2026-12-04', priority: 0.7, primary: true },
  { path: '/journal/', label: 'Journal', title: 'Journal: notes and changelogs from Kunj Company', description: 'Release notes, build notes and short essays from Kunj Company: what changed in Cycler, LMusic and Yuyu, what is next, and why it is built the way it is.', updated: '2026-12-04', priority: 0.6 },
  { path: '/press/', label: 'Press', title: 'Press kit: Kunj Company facts, bios and logos', description: 'Press kit for Kunj Company: the one-line description, key facts, a founder bio, product summaries, logo files and how to reach the studio for coverage.', updated: '2026-12-04', priority: 0.5 },
  { path: '/support/', label: 'Support us', title: 'Support Kunj Company: buy a coffee or get the newsletter', description: 'Kunj Company apps have no ads and sell no data. If they help you, buy the studio a coffee, star a repo on GitHub, or join the newsletter for launch news.', updated: '2026-12-04', priority: 0.5 },
  { path: '/contact/', label: 'Contact', title: 'Contact Kunj Company: bugs, help, press and ideas', description: 'How to reach Kunj Company: GitHub issues for bugs in Cycler, LMusic and Yuyu, the GitHub organisation, the press kit, and an email address coming soon.', updated: '2026-12-04', priority: 0.4 },
  { path: '/privacy/', label: 'Privacy', title: 'Privacy policy for the Kunj Company website', description: 'The privacy policy for kunj.company: a static site with no cookies and no analytics, hosted on Vercel, and where each app keeps its own privacy policy.', updated: '2026-12-04', priority: 0.3 },
  { path: '/terms/', label: 'Terms', title: 'Terms of use for the Kunj Company website', description: 'Terms of use for kunj.company: using the site, links to products and other sites, content and names, liability, and governing law in India (Kerala courts).', updated: '2026-12-04', priority: 0.3 },
];

export const page = (path: string): PageMeta => {
  const p = pages.find((x) => x.path === path);
  if (!p) throw new Error(`No page metadata for ${path} in src/data/pages.ts`);
  return p;
};
