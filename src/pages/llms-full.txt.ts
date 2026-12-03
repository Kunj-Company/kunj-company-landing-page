import type { APIRoute } from 'astro';
import { site, abs } from '@/data/site';
import { products, statusLabel, type Product } from '@/data/products';
import { allPages, getPosts } from '@/lib/routes';

const list = (items: string[]) => items.map((x) => `- ${x}`).join('\n');

const productMd = (p: Product) =>
  [
    `## ${p.name}`,
    `> ${p.answer}`,
    [
      `- Category: ${p.category}`,
      `- Status: ${statusLabel[p.status]}`,
      `- Platforms: ${p.platforms.join(', ')}`,
      `- Cost: ${p.cost}`,
      `- Open source: ${p.openSource ? `yes${p.licence ? ` (${p.licence} licence)` : ''}` : 'no'}`,
      ...(p.released ? [`- Released: ${p.released}`] : []),
      `- Made for: ${p.audience}`,
      `- Credit: ${p.credit}`,
      `- Studio page: ${abs(`/products/${p.slug}/`)}`,
      ...(p.site ? [`- Product site: ${p.site}`] : []),
      ...p.links.filter((l) => l.href !== p.site).map((l) => `- ${l.label}: ${l.href}`),
    ].join('\n'),
    `### Features\n\n${list(p.features)}`,
    p.privacy.length ? `### Privacy\n\n${list(p.privacy)}` : '',
    p.faqs.length ? `### Questions\n\n${p.faqs.map((f) => `#### ${f.q}\n\n${f.a}`).join('\n\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

/** The studio and every product as one Markdown document, generated from the data files. */
export const GET: APIRoute = async () => {
  const [all, posts] = await Promise.all([allPages(), getPosts()]);
  const body = [
    `# ${site.name}: complete reference`,
    `> ${site.description}`,
    [
      `${site.meaning} Founded in ${site.foundingYear} in ${site.location.locality}, ${site.location.region}, ${site.location.country} by ${site.founder.name} (${site.founder.alias}). ${site.legal}`,
      `Principles: no ads, no tracking, no account needed, local-first, mostly open source and inexpensive. The studio is supported by donations via ${site.donate.label}: ${site.donate.url}`,
      `Website: ${site.url}/ · Founder: ${site.founder.url}${site.social.github ? ` · GitHub: ${site.social.github}` : ''}`,
    ].join('\n\n'),
    '# Products',
    ...products.map(productMd),
    '# Studio pages',
    ...all.filter((p) => p.kind === 'page').map((p) => `## ${p.title}\n\n${abs(p.path)}\n\n${p.description}`),
    ...(all.some((p) => p.kind === 'comparison')
      ? ['# Comparisons', ...all.filter((p) => p.kind === 'comparison').map((p) => `## ${p.title}\n\n${abs(p.path)}\n\n${p.description}`)]
      : []),
    ...(posts.length
      ? [
          '# Journal',
          ...posts.map((e) =>
            [`## ${e.data.title}`, `${abs(`/journal/${e.id}/`)} · ${e.data.published.toISOString().slice(0, 10)}`, e.data.answer ? `> ${e.data.answer}` : '', e.data.description, (e.body ?? '').replace(/^(#{1,4}) /gm, '##$1 ').trim()].filter(Boolean).join('\n\n'),
          ),
        ]
      : []),
  ];
  return new Response(body.join('\n\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
