import type { APIRoute } from 'astro';
import { site, abs } from '@/data/site';
import { getPosts } from '@/lib/routes';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** RSS 2.0 feed of journal posts, newest first. */
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const items = posts
    .map((e) => {
      const url = abs(`/journal/${e.id}/`);
      return `    <item>
      <title>${esc(e.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${e.data.published.toUTCString()}</pubDate>
      <dc:creator>${esc(site.founder.name)}</dc:creator>
${e.data.tags.map((t) => `      <category>${esc(t)}</category>`).join('\n')}
      <description>${esc(e.data.description)}</description>
    </item>`.replace(/\n\n/g, '\n');
    })
    .join('\n');
  const built = (posts[0]?.data.updated ?? new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00Z`)).toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(`${site.name} journal`)}</title>
    <link>${abs('/journal/')}</link>
    <description>${esc(`Notes and updates from ${site.name}: ${site.tagline.toLowerCase()}.`)}</description>
    <language>en</language>
    <copyright>${esc(`© ${site.name}`)}</copyright>
    <lastBuildDate>${built}</lastBuildDate>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${abs('/icon-192.png')}</url>
      <title>${esc(`${site.name} journal`)}</title>
      <link>${abs('/journal/')}</link>
    </image>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
