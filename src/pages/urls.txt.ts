import type { APIRoute } from 'astro';
import { abs } from '@/data/site';
import { allPages } from '@/lib/routes';

/** Every indexable URL, most important first. Read by scripts/indexnow.mjs. */
export const GET: APIRoute = async () => {
  const urls = (await allPages()).map((p) => abs(p.path));
  return new Response(urls.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
