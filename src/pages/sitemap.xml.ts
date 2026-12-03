import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { allPages, ogPath } from '@/lib/routes';
import { products } from '@/data/products';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Real product screenshots (not logos) for product hub pages. */
const shots = (path: string) => {
  const p = products.find((x) => path === `/products/${x.slug}/`);
  return (p?.shots ?? [])
    .map((s) => `
    <image:image>
      <image:loc>${abs(s.src)}</image:loc>
      <image:title>${esc(s.alt)}</image:title>
    </image:image>`)
    .join('');
};

/** Every indexable page with its last-changed date, share image and screenshots. (Google ignores changefreq/priority, so they are omitted.) */
export const GET: APIRoute = async () => {
  const urls = (await allPages())
    .map(
      (p) => `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${p.updated}</lastmod>
    <image:image>
      <image:loc>${abs(ogPath(p.path))}</image:loc>
      <image:title>${esc(p.title)}</image:title>
    </image:image>${shots(p.path)}
  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
