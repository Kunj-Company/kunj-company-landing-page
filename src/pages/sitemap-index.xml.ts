import type { APIRoute } from 'astro';
import { site } from '@/data/site';
import { allPages } from '@/lib/routes';

export const GET: APIRoute = async () => {
  const pages = await allPages();
  const lastmod = pages.map((p) => p.updated).sort().at(-1);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${site.url}/sitemap.xml</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>
</sitemapindex>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
