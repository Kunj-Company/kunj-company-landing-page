import { getCollection } from 'astro:content';
import { pages } from '@/data/pages';
import { products } from '@/data/products';
import { comparisons } from '@/data/comparisons';

export type PageKind = 'page' | 'product' | 'post' | 'comparison';

export interface PageInfo {
  /** Canonical path with trailing slash. */
  path: string;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD) of the last meaningful change. */
  updated: string;
  priority: number;
  kind: PageKind;
  /** Short label for the OG kicker. */
  kicker: string;
  /** Accent colour (products and their comparisons). */
  color?: string;
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Published journal posts, newest first. */
export async function getPosts() {
  const all = await getCollection('journal', (e) => !e.data.draft);
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

/** `/` -> `home`; `/products/cycler/` -> `products/cycler`. Matches Base.astro and schema.ts. */
export const ogSlug = (path: string) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, ''));
export const ogPath = (path: string) => `/og/${ogSlug(path)}.png`;

/** Every indexable URL on the site, most important first. */
export async function allPages(): Promise<PageInfo[]> {
  const out: PageInfo[] = pages.map((p) => ({
    path: p.path,
    title: p.title,
    description: p.description,
    updated: p.updated,
    priority: p.priority,
    kind: 'page',
    kicker: p.path === '/' ? 'Independent product studio' : p.label,
  }));

  for (const p of products) {
    out.push({
      path: `/products/${p.slug}/`,
      title: p.seo.title || `${p.name}: ${p.tagline}`,
      description: p.seo.description || p.answer,
      updated: p.updated,
      priority: p.status === 'upcoming' ? 0.7 : 0.9,
      kind: 'product',
      kicker: p.category,
      color: p.color,
    });
  }

  for (const c of comparisons) {
    const p = products.find((x) => x.slug === c.product);
    out.push({
      path: `/products/${c.product}/${c.slug}/`,
      title: c.title,
      description: c.description,
      updated: c.updated,
      priority: 0.6,
      kind: 'comparison',
      kicker: p ? `${p.name} · Comparison` : 'Comparison',
      color: p?.color,
    });
  }

  const posts = await getPosts();
  const journal = out.find((x) => x.path === '/journal/');
  if (journal && posts.length) {
    const latest = posts.map((e) => iso(e.data.updated)).sort().at(-1)!;
    if (latest > journal.updated) journal.updated = latest;
  }
  for (const e of posts) {
    out.push({
      path: `/journal/${e.id}/`,
      title: e.data.title,
      description: e.data.description,
      updated: iso(e.data.updated),
      priority: 0.5,
      kind: 'post',
      kicker: `Journal · ${e.data.published.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}`,
    });
  }

  return out.sort((a, b) => b.priority - a.priority);
}
