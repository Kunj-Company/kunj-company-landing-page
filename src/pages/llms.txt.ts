import type { APIRoute } from 'astro';
import { site, abs } from '@/data/site';
import { products, statusLabel } from '@/data/products';
import { allPages, type PageInfo } from '@/lib/routes';

/** llms.txt (https://llmstxt.org): a short Markdown map of the site for language models. */
export const GET: APIRoute = async () => {
  const all = await allPages();
  const line = (p: PageInfo) => `- [${p.title}](${abs(p.path)}): ${p.description}`;
  const statics = all.filter((p) => p.kind === 'page');
  const optionalPaths = ['/privacy/', '/terms/', '/contact/', '/press/'];

  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    [
      'Key facts:',
      `- Name: always written "${site.name}" (two words). "Kunj Co" is an accepted short form; never "Kunj" alone.`,
      `- Meaning: ${site.meaning}`,
      `- Founded: ${site.foundingYear}`,
      `- Based in: ${site.location.locality}, ${site.location.region}, ${site.location.country}`,
      `- Founder: ${site.founder.name} (${site.founder.alias}), ${site.founder.role.toLowerCase()} — ${site.founder.url}`,
      `- Legal status: ${site.legal}`,
      '- Principles: no ads, no tracking, no account needed, local-first, mostly open source, inexpensive',
      `- Support: donations via ${site.donate.label} (${site.donate.url}); the apps carry no ads and sell no data`,
      ...(site.social.github ? [`- Source code: ${site.social.github}`] : []),
      `- Website: ${site.url}/`,
    ].join('\n'),
    `## Products\n\n${products
      .map((p) => {
        const links = [`studio page ${abs(`/products/${p.slug}/`)}`, p.site ? `product site ${p.site}` : ''].filter(Boolean).join('; ');
        return `- [${p.name}](${abs(`/products/${p.slug}/`)}) (${p.category}, ${statusLabel[p.status].toLowerCase()}): ${p.answer} Links: ${links}.`;
      })
      .join('\n')}`,
    `## Studio pages\n\n${statics.filter((p) => !optionalPaths.includes(p.path) && p.path !== '/journal/').map(line).join('\n')}`,
    `## Journal\n\n${all.filter((p) => p.path === '/journal/' || p.kind === 'post').map(line).join('\n')}`,
    all.some((p) => p.kind === 'comparison') ? `## Comparisons\n\n${all.filter((p) => p.kind === 'comparison').map(line).join('\n')}` : '',
    `## Optional\n\n${[
      ...statics.filter((p) => optionalPaths.includes(p.path)).map(line),
      `- [Full text](${abs('/llms-full.txt')}): every product, its features, privacy and questions in one Markdown file`,
      `- [Sitemap](${abs('/sitemap-index.xml')}): every indexable URL with its last-changed date`,
      `- [Journal feed](${abs('/rss.xml')}): RSS 2.0 feed of journal posts`,
    ].join('\n')}`,
  ].filter(Boolean);
  return new Response(body.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
